---
title: obsutil 迁移天翼云对象存储、备份数据与审计日志到华为云 OBS
date: 2026-12-29
tags: [obsutil, OBS, obsfs, SFTP, 对象存储, 数据迁移]
excerpt: 天翼云数据迁到华为云 OBS 时，OMS 和 RDA 都走不通，用 obsutil 命令行批量搬运对象、备份文件和审计日志，含挂载并行文件系统的下载路径。
---

## 适用场景

从天翼云迁到华为云，涉及对象存储桶、数据库备份文件、日志服务和数据库审计日志四类数据的迁移。这几类数据用华为云现成的迁移服务都不顺手，原因很具体：

- **OMS 不支持天翼云**：只能选 http/https 数据源，且必须提供 URL 列表文件，一行一个“源端 URL + 目标端对象名”。客户对象数量大时，人工整理列表几乎不可行。
- **RDA 没有适配合营云 SDK**：直接调 OBS SDK 会报错，走不通。

因此统一改用 obsutil 命令行工具。它支持批量处理和断点续传，在华为云侧的 Linux 服务器上就能同时对接天翼云的 S3 兼容接口和华为云 OBS。

## 方案总览

| 数据类型 | 迁移方式 | 关键工具 |
| --- | --- | --- |
| 对象存储桶 | 服务器装 obsutil，直接在两端的桶之间复制 | `obsutil cp` |
| 数据库备份文件 | 挂载 OBS 并行文件系统，浏览器下载直接落盘 | `obsfs` + 浏览器 |
| 数据库审计日志 | 天翼云 FTP 外发到自建 SFTP 服务器，再上传 OBS | SFTP + `obsutil` |

## 方案一：对象存储迁移

### 1. 购买华为云 Linux 服务器

在华为云购买一台 Linux 弹性云服务器，规格按对象数量和数据量选择，网络需能同时访问天翼云和华为云 OBS 的 Endpoint。

![对象存储迁移：服务器上装 obsutil，分别与两端 OBS 初始化后互传](./images/architecture-object.png)

### 2. 安装并初始化 obsutil

```sh
wget https://obs-community.obs.cn-north-1.myhuaweicloud.com/obsutil/current/obsutil_linux_amd64.tar.gz
# 国际站下载链接：https://support.huaweicloud.com/intl/zh-cn/utiltg-obs/obs_11_0003.html
tar -xzvf obsutil_linux_amd64.tar.gz
cd obsutil_linux_amd64_x.x.x
chmod 755 obsutil
./obsutil version

# 分别使用天翼云和华为云的永久 AK、SK 初始化配置
./obsutil config -i=xxxxx -k=xxxx -e=xxxxx

# 检查连通性
./obsutil ls -s
```

`-e` 参数指定 Endpoint。两端各初始化一次时，先配好一端完成列举和复制，再用另一端的 AK/SK 和 Endpoint 执行一次配置，注意记录每次使用的配置对应的端。

### 3. 复制桶内对象

```sh
./obsutil cp obs://src-bucket obs://dst-bucket -f -r -crr -u
```

| 参数 | 作用 |
| --- | --- |
| `-f` | 强制覆盖同名对象 |
| `-r` | 递归复制目录和前缀 |
| `-crr` | 跨区域复制模式 |
| `-u` | 增量上传，目的端已存在的对象自动跳过 |

`-u` 会先全量列举目的端对象再比对，对象数量达到百万级时列举阶段本身就很耗时。这种情况建议先在服务端按前缀拆分，分批执行。

obsutil 一次使用一套 Endpoint 配置，跨云复制时如果当前配置指向目的端，源端对象无法直接以 `obs://` 形式读取。可行做法有两种：用 `-e` 临时切换 Endpoint，或把对象先下载到本地再上传到目的桶。

## 方案二：数据库备份数据迁移

天翼云的数据库备份文件需要在浏览器里逐个下载，因此走“挂载 + 图形界面下载”的路径，让下载动作直接落到 OBS 上，避免本地磁盘中转。

![备份数据迁移：obsfs 挂载并行文件系统，图形界面下载直接落盘](./images/architecture-backup.png)

### 1. 购买 OBS 并行文件系统和 Linux 服务器

并行文件系统用于提供 POSIX 语义的挂载点，服务器需要与并行文件系统同区域。

### 2. 用 obsfs 挂载并行文件系统

```sh
wget https://obs-community.obs.cn-north-1.myhuaweicloud.com/obsfs/current/obsfs_CentOS7.6_amd64.tar.gz
# 国际站下载链接：https://support.huaweicloud.com/intl/zh-cn/fstg-obs/obs_12_0004.html
tar -xzvf obsfs_CentOS7.6_amd64.tar.gz
cd obsfs_CentOS7.6_amd64

# 配置运行环境（按发行版二选一）
yum install -y openssl-devel fuse fuse-devel          # CentOS
apt-get install -y libfuse-dev libcurl4-openssl-dev   # Debian/Ubuntu

# 安装 obsfs
./install_obsfs.sh
./obsfs --version

# 初始化，将访问密钥加密后写入密钥文件
./obsfs --password_encryption -o ak=XXXXXXX -o sk=XXXXXXXXX -o passwd_file=/etc/passwd-obsfs

# 创建挂载点并挂载
mkdir -p /mnt/mount_path/
./obsfs filesystem001 /mnt/mount_path/ -o url=obs.cn-north-1.myhuaweicloud.com -o passwd_file=/etc/passwd-obsfs -o big_writes -o max_write=131072 -o nonempty -o use_ino

# 检查挂载结果
df -h
```

`-o use_ino` 保证同一对象多次访问返回同一个 inode，浏览器下载大文件时更稳定；`-o nonempty` 允许挂载到非空目录。

### 3. 安装图形化界面

```sh
# 安装图形桌面组件
yum groupinstall "Server with GUI"

# 设置开机启动到图形界面
systemctl set-default graphical.target
```

安装完成后重启服务器，用 VNC 或远程桌面登录图形界面。

### 4. 浏览器下载备份数据

在服务器图形界面的浏览器里登录天翼云控制台，进入备份数据页面，把文件直接下载到 `/mnt/mount_path/` 下。下载完成的文件即已写入 OBS 并行文件系统，无需再单独上传。

## 方案三：数据库审计日志迁移

数据库审计日志不属于天翼云的标准数据，导出协议只支持 FTP，而且控制台同样只支持 SFTP 单条下载。做法是在华为云侧搭一台 SFTP 服务器作为落地端，天翼云按季度外发，再统一用 obsutil 上传到 OBS。

![审计日志迁移：天翼云按季度 SFTP 外发到华为云服务器，再上传 OBS](./images/architecture-audit-log.png)

### 1. 在华为侧搭建 SFTP 服务器

创建一台 Linux 服务器，安装 `openssh-server`，为天翼云侧创建一个专用账号，只授予目标目录的写权限，并通过安全组把源端天翼云的出口地址加入白名单。

### 2. 安装并初始化 obsutil

```sh
wget https://obs-community.obs.cn-north-1.myhuaweicloud.com/obsutil/current/obsutil_linux_amd64.tar.gz
tar -xzvf obsutil_linux_amd64.tar.gz
cd obsutil_linux_amd64_x.x.x
chmod 755 obsutil
./obsutil version

# 使用华为云永久 AK、SK 初始化配置
./obsutil config -i=xxxxx -k=xxxxx -e=xxxxx

# 检查连通性
./obsutil ls -s
```

### 3. 在天翼云控制台配置 SFTP 外发

进入数据库审计的“本地备份数据”页签，先点击“修改”把外发协议设置为 FTP，再在每条备份记录右侧点击“FTP 外送”。

![天翼云数据库审计控制台的本备份数据页与 FTP 外送入口](./images/console-audit-ftp.png)

### 4. 按季度外发日志到 SFTP 服务器

在天翼云控制台按季度导出审计日志，填写 SFTP 服务器的地址、端口、账号和目录，等待外发完成。外发是按备份记录逐条发起，季度内文件较多时需要预留时间。

### 5. 上传日志到 OBS

外发完成后，在 SFTP 服务器上把日志目录上传到 OBS 桶。

```sh
./obsutil cp /data/audit-logs/ obs://dst-bucket/audit-log/ -f -r -u
```

`-u` 会跳过目的端已存在的对象，适合每季度重复执行。上传完成后用 `./obsutil ls obs://dst-bucket/audit-log/` 核对对象数量。

## 验证结果

| 场景 | 校验方式 | 通过标准 |
| --- | --- | --- |
| 对象存储 | `./obsutil ls obs://dst-bucket` 对比源端对象数 | 数量一致，抽样对象大小一致 |
| 备份文件 | 在 OBS 控制台查看并行文件系统目录 | 文件大小与天翼云侧一致，可正常下载 |
| 审计日志 | 比对 SFTP 目录与 OBS 前缀下的文件数和总大小 | 一致，无 0 字节文件 |

## 注意事项

- **凭证安全**：AK/SK 会以加密形式写入 `/etc/passwd-obsfs` 和 obsutil 的配置文件，迁移结束后删除文件并在控制台轮换密钥。
- **网络出口**：跨云复制走公网时，按数据量估算带宽和流量费用；数据量大时优先走专线或 VPN。
- **增量与一致性**：`-u` 只按对象是否存在判断，不校验内容。源端对象被覆盖写时，需要清理目的端对应对象后重传。
- **凭据混用**：两端配置使用不同的 AK/SK 时，同一台服务器上要明确当前 `obsutil config` 指向哪一端，避免把目的端对象当成源端。
- **图形界面开销**：为下载安装 GUI 会占用额外内存，下载任务结束后可卸载并改回多用户模式。
