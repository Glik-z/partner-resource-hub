---
title: Forward traffic during a DNS cutover
date: 2026-12-29
tags: [DNS, Nginx, ELB, iptables]
excerpt: Keep requests reaching the new service while clients still cache the previous A record.
---

## When to use this approach

During a cutover to Huawei Cloud, the domain's A record changes to an elastic IP address (EIP). Caching speeds up lookups but also delays the change. Resolvers may still return the previous address after the authoritative server has updated its record.

Propagation time varies. The previous TTL governs cached records that change or disappear, while the negative cache TTL applies to previously missing records. Some resolvers extend a 60-second TTL to 600 seconds or more, and others ignore it. The planning estimates in this example are two hours within China and 48 hours overseas. Verify propagation from each region.

Even a small share of requests hitting the old IP can disrupt a sensitive service. Keep forwarding those requests to Huawei Cloud while cached records expire.

## Option 1. Forward through a load balancer and Nginx pool

### Architecture

Place Nginx servers behind the existing F5 or SLB load balancer. Each proxy must be able to reach the Huawei Cloud EIP so requests sent to the old address reach the new environment.

![Source SLB and Nginx pool forwarding requests over the internet to Huawei Cloud ELB and backend services](./images/architecture.png)

### Cutover sequence

1. Before cutover, deploy a reverse proxy pool behind the source load balancer. Check outbound internet connectivity on each Nginx host.
2. After switching DNS, immediately associate the old address with the load balancer or update the service's SLB backend group.
3. The load balancer sends requests to Nginx, which forwards them to the public IP of Huawei Cloud ELB.
4. Monitor outgoing traffic with a tool such as ntop and watch the Nginx access logs. When traffic and new log entries stop, verify DNS convergence before retiring the forwarding path.

### Procedure

1. Compile and install Nginx. This example uses CentOS 7.2.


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

- Add Nginx to the shell path so it can run from any directory.


```sh
vim /etc/profile

# Append
export NGINX_HOME=/usr/local/nginx
export PATH=$PATH:$NGINX_HOME/sbin

# Reload the environment
source /etc/profile
```

- Configure startup at boot.


```sh
vim /etc/rc.d/rc.local
# Append
/usr/local/nginx/sbin/nginx

chmod +x /etc/rc.d/rc.local
source /etc/rc.d/rc.local
```

Use `nginx -t` to check syntax, `nginx` to start, `nginx -s stop` to stop and `nginx -s reload` to reload.

2. Configure the Nginx reverse proxy.

Replace `111.111.111.111` with the public ELB address in this HTTP example. Update the main configuration, check it and run `nginx -s reload`.

```nginx
upstream test {
    server 111.111.111.111:80;  # Public IP of Huawei Cloud ELB
}

server {
    listen 80;
    location / {
        proxy_pass http://test;
    }
}
```

## Option 2. Forward using iptables

An existing Linux host can use destination NAT (DNAT) to forward incoming web requests directly to the EIP.

### Procedure

1. Install iptables and enable forwarding on CentOS 7.2.

```sh
yum install iptables-services
systemctl enable iptables

# Enable forwarding for this session
echo 1 > /proc/sys/net/ipv4/ip_forward

# Persist forwarding across restarts
vim /etc/sysctl.conf
# Add
net.ipv4.ip_forward=1
```

2. Add forwarding rules.

In this example, `172.1.1.1` is the original service address and `111.111.111.111` is the Huawei Cloud EIP.

```sh
iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
iptables -t nat -A PREROUTING -i eth0 -p tcp -d 172.1.1.1 --dport 80 -j DNAT --to 111.111.111.111:80
```

Persist the rules in `/etc/rc.local` so they survive a restart.

```sh
vim /etc/rc.local
# Add
iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
iptables -t nat -A PREROUTING -i eth0 -p tcp -d 172.1.1.1 --dport 80 -j DNAT --to 111.111.111.111:80
```

This layer 4 method cannot route by HTTP host or path or rewrite headers such as `X-Forwarded-For`. Use the first option for host-based routing.

## Verification and cleanup

| Check | Method | Expected result |
| --- | --- | --- |
| Forwarding | Run `curl -H "Host: example.com" http://127.0.0.1` on the proxy with the actual service domain | The response comes from Huawei Cloud |
| Traffic | Monitor outbound traffic with ntop or `iftop` | Traffic falls to zero |
| Logs | Watch the Nginx `access.log` | No new requests appear |
| DNS | Run `dig example.com +trace` for the service domain from multiple regions or use a DNS checking service | All checks return the new EIP |

Once traffic stays at zero, retire the source proxy pool, remove temporary rules and restore the usual TTL.

## Operational notes

- **TTL.** Reduce the record TTL to 60 seconds 24 to 48 hours before cutover to limit the lifetime of stale records.
- **TLS.** If the source only passes through encrypted traffic, install the certificate on the Huawei Cloud ELB. Check the protocol at each hop. The HTTP example above covers port 80 only.
- **Source addresses.** The destination sees the proxy egress address. Limit the forwarding endpoint's security group to the intended source addresses.
- **Rollback.** Keep the original backends available until the new environment is stable. Point the original load balancer back to them to revert traffic still reaching the old address. Clients already using the new EIP need a separate rollback path.
