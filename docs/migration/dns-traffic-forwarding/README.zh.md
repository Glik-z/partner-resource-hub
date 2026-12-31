---
title: 域名解析变更DNS流量转发方案
date: 2026-12-29
tags: [DNS, Nginx, iptables, ELB, 业务割接, 流量转发]
excerpt: 割接时把 A 记录改到华为云 EIP 后，缓存会让部分客户端继续访问旧地址。用源端负载均衡加 Nginx 反向代理，或 iptables 端口转发，把这段流量接到新环境。
---

## 适用场景

客户业务割接到华为云时，需要进行域名解析记录变更，把原来的 A 记录解析更换成华为云的 EIP，DNS 有缓存机制，多数情况下能缩短解析时间，但缓存同样意味着生效延迟：权威服务器上的记录已经改了，缓存服务器可能还留着旧记录。

我们将权威的记录变更到全网生效这个过程叫 propagation（传播），它的时间是不确定的，理论上的最大值即是TTL值。记录变更或删除时按原 TTL 计算，新增记录按域的 nTTL 计算。DNS 协议建议缓存服务器尊重甚至缩短 TTL，但现实中有些缓存会擅自把 TTL 改大，例如记录本来设 60 秒，运营商缓存上变成 600 秒甚至更大，还有少数缓存根本不遵循 TTL。国内 DNS 完全生效通常需要 2 小时，海外需要 48 小时。

未生效的终端占比不高，流量也小，但对解析变更敏感的业务不能接受这段时间里出现访问异常。方案的目标就是：在旧解析仍生效的窗口内，把落在旧 IP 上的流量也接到华为云。

## 方案一：负载均衡 + Nginx 集群转发

### 方案说明

结合客户源端的负载均衡设备（F5、SLB 等），在后端配置 Nginx 转发服务器，网络可达的前提下，Nginx 把请求转发到华为云 EIP，旧解析的流量因此落到新环境。

![源端 SLB 挂 Nginx 集群，经公网转发到华为云 ELB，再分发到各服务](./images/architecture.png)

### 操作流程

1. 割接前在源端部署 Nginx 反向代理集群，可以用 SLB 等负载均衡产品做前端，后端挂 Nginx 转发服务器，要求这些服务器能访问公网。
2. 域名切换后，迅速把源端域名 IP 绑到负载均衡上，或修改业务SLB 对应的后端服务器组。
3. 负载均衡把请求转给后端 Nginx，Nginx 再通过公网转发到华为云 ELB 的公网 IP。
4. 在源端 Nginx 上部署网络监控工具（例如 ntop），同时观察后端 Nginx 的 access 日志。当监控显示无流量、access 日志停止更新，说明 DNS 解析已经全部指向华为云，可以下线转发链路。

### 操作步骤

1. 编译安装 Nginx（以 CentOS 7.2 为例）。


```sh
yum -y install gcc-c++ pcre-devel openssl openssl-devel libevent wget git
cd /home
wget https://nginx.org/download/nginx-1.14.2.tar.gz
tar -xvf nginx-1.14.2.tar.gz
cd nginx-1.14.2/
./configure --user=nobody --group=nobody --prefix=/usr/local/nginx \
  --with-http_stub_status_module --with-http_gzip_static_module \
  --with-http_realip_module --with-http_sub_module \
  --with-http_ssl_module --with-stream
make && make install
```

- 把 Nginx 加入系统变量，便于命令行直接调用。


```sh
vim /etc/profile

# 追加
export NGINX_HOME=/usr/local/nginx
export PATH=$PATH:$NGINX_HOME/sbin

# 使变量生效
source /etc/profile
```

- 设置开机自启。


```sh
vim /etc/rc.d/rc.local
# 追加
/usr/local/nginx/sbin/nginx

chmod +x /etc/rc.d/rc.local
source /etc/rc.d/rc.local
```

常用命令：语法检查 `nginx -t`，启动 `nginx`，停止 `nginx -s stop`，重载 `nginx -s reload`。

2. Nginx 反向代理配置

Nginx 的 HTTP 反向代理配置如下（把 `111.111.111.111` 换成华为云 ELB 的公网 IP），修改主配置文件后执行 `nginx -s reload`。

```nginx
upstream test {
    server 111.111.111.111:80;  # 华为云 ELB 的公网 IP
}

server {
    listen 80;
    location / {
        proxy_pass http://test;
    }
}
```

## 方案二：iptables 转发

不想额外部署 Nginx 时，可以直接在源端一台 Linux 主机上做 DNAT，把收到的 Web 请求转到华为云的 EIP。

### 操作步骤

1. 安装iptables（以 CentOS 7.2 为例）

```sh
yum install iptables-services
systemctl enable iptables

# 临时开启内核转发
echo 1 > /proc/sys/net/ipv4/ip_forward

# 永久开启，避免主机重启失效
vim /etc/sysctl.conf
# 新增
net.ipv4.ip_forward=1
```

2. 新增转发规则

`172.1.1.1` 为源端对外提供服务的地址，`111.111.111.111` 为华为云 EIP。

```sh
iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
iptables -t nat -A PREROUTING -i eth0 -p tcp -d 172.1.1.1 --dport 80 -j DNAT --to 111.111.111.111:80
```

规则要持久化，写入 `/etc/rc.local`，否则重启后丢失。

```sh
vim /etc/rc.local
# 新增
iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
iptables -t nat -A PREROUTING -i eth0 -p tcp -d 172.1.1.1 --dport 80 -j DNAT --to 111.111.111.111:80
```

iptables 方案只做四层转发，不解析 HTTP，因此无法按域名或路径分流，也不改写 `X-Forwarded-For` 等头部。业务需要按 Host 区分时用方案一。

## 验证与收尾

| 检查项 | 做法 | 通过标准 |
| --- | --- | --- |
| 转发链路 | 在源端 Nginx 上 `curl -H "Host: 业务域名" http://127.0.0.1` | 返回华为云侧内容 |
| 流量衰减 | ntop 或 `iftop` 观察源端出口流量 | 流量逐步下降，最终归零 |
| 日志静默 | 查看 Nginx `access.log` | 不再有新记录 |
| 解析收敛 | 多地域执行 `dig 业务域名 +trace` 或第三方 DNS 检测 | 均解析到新 EIP |

流量归零并稳定一段时间后，再下线源端转发集群和临时规则，同时把 TTL 调回正常值。

## 注意事项

- **提前调小 TTL**：割接前 24 至 48 小时把记录的 TTL 改成 60 秒，能显著缩短旧解析的残留时间，比事后补救有效。
- **证书与域名**：Nginx 只做转发时不必在源端配置证书，但华为云侧 ELB 需要配好 HTTPS 证书，否则会出现协议不匹配。
- **回源地址**：源端 Nginx 转发到 EIP 会暴露源站出口 IP，安全组建议只放通源端出口地址，避免被直接访问。
- **回退能力**：转发链路保留到确认新环境稳定为止。回退时把源端 LB 的后端指回原服务器即可，不需要再改 DNS。
