---
title: 通过 Rclone 迁移NAS、对象存储与块存储到华为云SFS、OBS及EVS
date: 2026-12-29
tags: [Rclone, SFS, OBS, EVS, NAS, 数据迁移]
excerpt: 用开源工具 Rclone 把本地NAS、对象存储和块存储数据迁移到华为云 SFS Turbo、OBS 与 EVS，包含配置、命令和数据一致性校验方法。
---

## 适用场景

当需要将业务数据搬到华为云，可以通过 Rclone 在源端和目的端之间做多次数据同步。Rclone 是开源的命令行同步工具，支持 NFS、S3  SFTP 等多种协议，能够将本地NAS、对象存储和块存储数据迁移到华为云 SFS Turbo、OBS 与 EVS。

本文覆盖三种常见迁移路径：

| 数据类型 | 源端 | 目的端 | Rclone |
| --- | --- | --- | --- |
| 文件存储 | 本地或友商云 | SFS、SFS Turbo | 本地目录（NFS 挂载） |
| 对象存储 | 友商云兼容S3 协议 | OBS | `s3` |
| 块存储 | 源端服务器磁盘目录 | EVS 挂载目录 | `sftp` |

## 方案架构

![方案架构](./images/step-rclone-solution-architecture.png)

三条路径都不需要在源端安装 Agent，也不依赖厂商提供的专用迁移工具，切换前删掉 Rclone 即可。

## 准备工作

- 迁移文件存储：一台与 SFS Turbo 同 VPC 的 Linux 弹性云服务器，具备 root 权限；源端 NAS 的挂载地址和目的端 SFS Turbo 的挂载地址。
- 迁移对象存储：一台可访问源端和目的端 Endpoint 的主机（Windows 或 Linux 均可）；两端桶名、Region、Endpoint 和 AK/SK。
- 迁移块存储：源端服务器开放 SSH 端口，具备可登录的用户名和密码；目的端服务器已挂载 EVS 盘，预留不低于源数据量的空间。
- 预留足够的迁移窗口。建议先用小批量数据试跑，测出实际速率后再估算全量所需时长。

## 方案一：迁移文件存储到 SFS 或 SFS Turbo

#### 1. 创建目的端 Linux 服务器

在华为云创建一台 Linux 弹性云服务器，与目的端 SFS Turbo 置于同一 VPC，便于通过内网挂载。

#### 2. 挂载源端和目的端文件系统

分别创建挂载点，并用 NFSv3 参数挂载，避免长连接超时导致迁移中断。

```sh
mkdir -p /mnt/src /mnt/dst

# 挂载源端 NAS
mount -t nfs -o vers=3,timeo=600,noresvport,nolock,tcp <本地NAS挂载地址> /mnt/src

# 挂载目的端 SFS Turbo
mount -t nfs -o vers=3,timeo=600,noresvport,nolock,tcp <SFS Turbo挂载地址> /mnt/dst
```

挂载完成后用 `df -h` 确认两个目录都出现在结果中。

#### 3. 安装 Rclone

在服务器上下载并解压 Rclone，解压后的二进制文件可直接运行。

```sh
wget https://downloads.rclone.org/v1.53.4/rclone-v1.53.4-linux-amd64.zip
unzip rclone-v1.53.4-linux-amd64.zip
```

#### 4. 执行同步

按目录结构在两端之间复制数据。`copy` 只新增和更新，不会删除目的端已有文件，适合首次迁移。

```sh
rclone copy /mnt/src /mnt/dst -P --transfers 32 --checkers 64 --links --create-empty-src-dirs
```

- `-P`：实时显示进度、速率和剩余时间。
- `--transfers 32`：并发传输 32 个文件，机械盘源端可下调到 8～16。
- `--checkers 64`：并发校验 64 个文件。
- `--links`：把符号链接按 `.rclonelink` 文本文件保留，避免断链。
- `--create-empty-src-dirs`：保留源端空目录。

#### 5. 核对结果

两端挂载在同一台服务器上时，可以直接做一次比对，确认没有遗漏。

```sh
rclone check /mnt/src /mnt/dst
du -sh /mnt/src /mnt/dst
```

`0 differences found` 表示内容一致。若源端在迁移期间仍有写入，重复执行第 4 步即可补齐增量。

## 方案二：迁移对象存储到 OBS

#### 1. 准备源端和目的端信息

| 信息 | 源端 | 目的端 |
| --- | --- | --- |
| 桶名 | `s-bucket` | `d-bucket` |
| Region | cn-north-4 | cn-south-1 |
| Endpoint | obs.cn-north-4.myhuaweicloud.com | obs.cn-south-1.myhuaweicloud.com |
| 凭证 | 源端账号 AK/SK | 目的端账号 AK/SK |

AK/SK 需要有桶的读写权限。迁移完成后建议立即停用这对临时凭证。

#### 2. 下载安装 Rclone

Windows 主机从官网下载压缩包，解压后得到 `rclone.exe`，无需安装。

```text
https://downloads.rclone.org/v1.69.1/rclone-v1.69.1-windows-amd64.zip
```

其他版本见 <https://Rclone.org/downloads/>。

#### 3. 创建源端桶配置

先在解压目录打开 CMD，再逐项完成交互式配置。不同版本 Rclone 的菜单序号可能不同，以界面实际显示为准。

1. 进入 Rclone 解压目录，执行 `rclone config`，可以看到已有远端列表和操作菜单。

   ![执行 Rclone config 后的远端列表](./images/step-01-rclone-config.png)

2. 输入 `n` 新建远端，再输入配置名，例如 `s-bucket`。

3. 在存储类型列表中选择 S3 兼容协议，输入 `4`。

   ![选择 S3 兼容存储类型](./images/step-02-new-remote-s3.png)

4. 选择源端厂商。华为云 OBS 在列表中，输入 `12`；其他 S3 兼容厂商若没有独立选项，在列表末尾输入 `37`，选择 any other S3 compatible provider。

   ![列表末尾的第 37 项为通用的 S3 兼容厂商](./images/step-03-s3-compatible-provider.png)

   ![选择 Huawei Object Storage Service](./images/step-04-huawei-obs-provider.png)

5. 遇到 `env_auth` 时直接回车，取默认值 `1`，然后用交互方式录入 AK 和 SK。

   ![env_auth 选择在下一步手动输入凭证](./images/step-05-env-auth-ak.png)

6. 按提示选择桶所在 Region 的编号，再输入或选择对应的 Endpoint。

7. 选择 ACL 权限类型。这里设置的是新上传对象的默认权限，只影响后续写入的文件。迁移场景一般选 `1 private`，权限沿用桶的私有策略。

   ![ACL 选择 private](./images/step-06-acl-private.png)

8. 确认配置无误后输入 `y` 保存。命令行回显的 `Configuration complete` 和参数摘要可用于核对。

   ![配置完成并确认保留该远端](./images/step-07-config-confirm.png)

保存后，配置文件 `rclone.conf` 中会写入源端条目。AK/SK 以明文保存，注意文件权限和分发范围。

```ini
[s-bucket]
type = s3
provider = HuaweiOBS
access_key_id = ********
secret_access_key = ********
region = cn-north-4
endpoint = obs.cn-north-4.myhuaweicloud.com
acl = private
```

#### 4. 创建目的端桶配置

按上一步的方式再配置一个远端，命名为 `d-bucket`，填入目的端桶的 Region、Endpoint 和 AK/SK。也可以直接在 `rclone.conf` 中复制源端段落，改写名称、Region 和 Endpoint，省去交互步骤。

```ini
[d-bucket]
type = s3
provider = HuaweiOBS
access_key_id = ********
secret_access_key = ********
region = cn-south-1
endpoint = obs.cn-south-1.myhuaweicloud.com
acl = private
```

#### 5. 全量迁移

首次迁移把源端指定前缀下的全部对象同步到目的端。

```sh
rclone sync -P s-bucket:/other-obs/ d-bucket:/huawei-obs/
```

![全量同步完成后的传输统计](./images/step-10-sync-full.png)

注意 `sync` 会让目的端目录与源端保持一致，目的端同名路径下源端不存在的对象会被删除。目的端桶中如果有其他业务数据，请把迁移范围限制在独立前缀（上例中的 `/huawei-obs/`）内，或改用 `rclone copy`。

#### 6. 增量迁移

源端仍在写入时，重复执行同一条命令即可。Rclone 按大小和修改时间判断差异，只传输变化的对象。

```sh
rclone sync -P s-bucket:/other-obs/ d-bucket:/huawei-obs/
```

#### 7. 数据一致性校验

迁移结束后比对两端对象的哈希值和大小，只读不写，不影响目的端数据。

```sh
rclone check -P s-bucket:/other-obs/ d-bucket:/huawei-obs/
```

校验通过时输出 `0 differences found` 和 `matching files` 的计数。

![校验结果：0 differences found，1 个文件匹配](./images/step-11-check.png)

## 方案三：迁移块存储到 EVS

#### 1. 在目的端服务器把源端配置为 SFTP 远端

先在源端服务器确认已开启 SSH，并准备好登录用的公网 IP（或域名）、用户名和端口。然后在目的端服务器上执行 `rclone config`，新建一个远端。

1. 选择 SFTP 协议，输入对应编号（示例为 `50`）。不同版本序号可能不同，以界面为准。

   ![在存储类型列表中选择 SFTP](./images/step-12-sftp-protocol.png)

2. 依次输入源端主机地址、用户名和端口。密码可以在这里录入，也可以留空由 ssh-agent 提供。

   ![填写 SFTP 主机、用户名和端口](./images/step-13-sftp-host-user.png)

3. 其余选项保持默认，确认保存。远端列表中应出现一个 `sftp` 类型的条目，示例命名为 `localserver`。

   ![保存后的远端列表中出现 sftp 类型的 localserver](./images/step-14-sftp-save.png)

#### 2. 执行同步命令

把源端目录的内容写入已挂载的 EVS 目录。块存储通常是大文件，用 `--checksum` 按哈希校验，比默认的大小加时间更可靠。

```sh
rclone sync localserver:/path/to/your/local/data /mnt/evs_dst -P --transfers 16 --checksum
```

`--transfers 16` 会同时开 16 条 SFTP 连接，源端带宽或 CPU 紧张时调小到 4～8。

## 验证结果

| 路径 | 校验方式 | 通过标准 |
| --- | --- | --- |
| 文件存储 → SFS Turbo | `rclone check /mnt/src /mnt/dst` | `0 differences found`，`du -sh` 两端容量接近 |
| 对象存储 → OBS | `rclone check -P s-bucket:/other-obs/ d-bucket:/huawei-obs/` | `0 differences found`，文件计数与源端一致 |
| 块存储 → EVS | 迁移后再跑一次 `rclone check` | `0 differences found`，目录结构与源端一致 |

示例中一次小规模同步的统计为 `Transferred 1 / 1, 100%`、`Checks 3 / 3, 100%`、`Elapsed time 0.3s`。生产环境应以完整数据量为准，并在业务切换前做一次抽样读取验证。

## 注意事项

- **凭证安全**：`rclone.conf` 明文保存 AK/SK，迁移结束后清理测试机上的配置文件，并在控制台轮换或停用迁移专用凭证。
- **删除风险**：`sync` 会删除目的端多余对象，`copy` 不会。目的端不是空桶时优先使用 `copy`，或把范围限制在独立前缀内。
- **增量补齐**：全量迁移期间源端仍在写入，切换前需停写并再跑一次增量，然后立即校验。
- **并发与限速**：并发过高会让源端存储或链路成为瓶颈，出现大量重试时用 `--transfers`、`--tpslimit` 下调。
- **符号链接与权限**：迁移文件存储时若业务依赖软链接和属主权限，`Rclone` 默认的 `.rclonelink` 处理方式无法还原软链接，需评估改用文件系统级工具。
- **资源清理**：迁移完成后删除临时 Linux 服务器、公网 IP 和临时挂载点，避免持续计费。
