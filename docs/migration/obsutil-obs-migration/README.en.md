---
title: Move China Telecom Cloud data to Huawei Cloud OBS
date: 2026-12-29
tags: [obsutil, OBS, obsfs, SFTP]
excerpt: Transfer bucket objects, database backups and audit logs when managed migration paths are unavailable.
---

## When to use this approach

This migration from China Telecom Cloud covers object buckets, database backups, service logs and database audit logs. Two constraints limited the managed migration options available in this environment.

- **OMS source support.** The available HTTP/HTTPS option required a list pairing each source URL with a destination object name. Preparing this by hand was impractical for the number of objects involved.
- **RDA compatibility.** The environment's joint-cloud SDK was unsupported, and direct OBS SDK calls failed.

The team used obsutil on a Huawei Cloud Linux host instead. It supports batch transfers and resumable operations and can access the source S3-compatible endpoint and Huawei Cloud OBS.

## Transfer paths

| Data | Method | Tools |
| --- | --- | --- |
| Bucket objects | Copy between the two buckets from a transfer host | `obsutil cp` |
| Database backups | Download from a browser to a mounted OBS parallel file system | `obsfs` and a browser |
| Database audit logs | Export to a staging server and upload to OBS | SFTP and `obsutil` |

## Option 1. Transfer bucket objects

### 1. Provision a Linux ECS

Size the Huawei Cloud ECS for the object count and data volume. Verify that it can reach both providers' storage endpoints.

![Transfer host running obsutil with access to both object storage services](./images/architecture-object.png)

### 2. Install and initialize obsutil

```sh
wget https://obs-community.obs.cn-north-1.myhuaweicloud.com/obsutil/current/obsutil_linux_amd64.tar.gz
# International download guide: https://support.huaweicloud.com/intl/zh-cn/utiltg-obs/obs_11_0003.html
tar -xzvf obsutil_linux_amd64.tar.gz
cd obsutil_linux_amd64_x.x.x
chmod 755 obsutil
./obsutil version

# Configure the access keys for each provider separately
./obsutil config -i=xxxxx -k=xxxx -e=xxxxx

# Check connectivity
./obsutil ls -s
```

The `-e` argument selects the endpoint. Configure one provider's access key ID (AK), secret access key (SK) and endpoint, list its objects and perform the relevant copy step. Repeat for the second provider. Record which endpoint each configuration represents.

### 3. Copy objects

```sh
./obsutil cp obs://src-bucket obs://dst-bucket -f -r -crr -u
```

| Option | Purpose |
| --- | --- |
| `-f` | Proceed without an overwrite prompt |
| `-r` | Copy directories and prefixes recursively |
| `-crr` | Use cross-region replication mode for the copy |
| `-u` | Use incremental transfer to skip objects that require no update |

Listing and comparing destination objects can take substantial time for millions of keys. Divide the transfer by prefix and process each batch separately.

A destination-only configuration cannot resolve a source `obs://` path on another provider. Select the correct endpoint with `-e` for each operation or download locally with the source configuration and upload with the destination configuration.

## Option 2. Transfer database backups

In this environment, each backup required a separate browser download. Saving directly to a mounted OBS file system avoids staging backups on the local disk.

![Browser downloads saved directly to the parallel file system mounted by obsfs](./images/architecture-backup.png)

### 1. Provision an OBS parallel file system and Linux ECS

The parallel file system provides a POSIX-style mount point. Place the server in the same region.

### 2. Mount the file system with obsfs

```sh
wget https://obs-community.obs.cn-north-1.myhuaweicloud.com/obsfs/current/obsfs_CentOS7.6_amd64.tar.gz
# International download guide: https://support.huaweicloud.com/intl/zh-cn/fstg-obs/obs_12_0004.html
tar -xzvf obsfs_CentOS7.6_amd64.tar.gz
cd obsfs_CentOS7.6_amd64

# Choose the command for your distribution
yum install -y openssl-devel fuse fuse-devel          # CentOS
apt-get install -y libfuse-dev libcurl4-openssl-dev   # Debian/Ubuntu

# Install obsfs
./install_obsfs.sh
./obsfs --version

# Encrypt the keys and write the credentials file
./obsfs --password_encryption -o ak=XXXXXXX -o sk=XXXXXXXXX -o passwd_file=/etc/passwd-obsfs

# Create the mount point and mount the file system
mkdir -p /mnt/mount_path/
./obsfs filesystem001 /mnt/mount_path/ -o url=obs.cn-north-1.myhuaweicloud.com -o passwd_file=/etc/passwd-obsfs -o big_writes -o max_write=131072 -o nonempty -o use_ino

# Verify the mount
df -h
```

The `-o use_ino` option keeps inode numbers stable across repeated access to the same object, which helps large browser downloads. The `-o nonempty` option permits mounting over a nonempty directory.

### 3. Install a graphical desktop

```sh
# Install desktop packages
yum groupinstall "Server with GUI"

# Start the desktop at boot
systemctl set-default graphical.target
```

Restart the server after installation and sign in using VNC or a remote desktop client.

### 4. Download backups from the browser

Open the China Telecom Cloud console in the server's browser. On the backup page, save each file to `/mnt/mount_path/`. Completed downloads are already in the OBS parallel file system.

## Option 3. Transfer database audit logs

The source database audit console handles exports per backup record through its FTP export interface. In this example, an SFTP server on Huawei Cloud stages quarterly exports before obsutil uploads them to OBS.

![Quarterly audit exports staged on a Huawei Cloud host before upload to OBS](./images/architecture-audit-log.png)

### 1. Set up the SFTP server

Provision a Linux server and install `openssh-server`. Give the source a dedicated account with write access limited to the target directory. Allow the source egress addresses in the security group.

### 2. Install and initialize obsutil

```sh
wget https://obs-community.obs.cn-north-1.myhuaweicloud.com/obsutil/current/obsutil_linux_amd64.tar.gz
tar -xzvf obsutil_linux_amd64.tar.gz
cd obsutil_linux_amd64_x.x.x
chmod 755 obsutil
./obsutil version

# Configure Huawei Cloud access keys
./obsutil config -i=xxxxx -k=xxxxx -e=xxxxx

# Check connectivity
./obsutil ls -s
```

### 3. Configure outbound transfers in the source console

Open **Local Backup Data** under database auditing. Choose **Modify**, select the FTP export option and choose **FTP Export** beside each backup. Confirm the protocol supported by both endpoints before starting.

![Local backup records and the FTP export action in the database audit console](./images/console-audit-ftp.png)

### 4. Export audit logs by quarter

Enter the SFTP server address, port, account and directory. Wait for each export to finish. Schedule enough time to process individual backup records in quarters with many files.

### 5. Upload the logs to OBS

On the staging server, upload the completed log directory to the destination bucket.

```sh
./obsutil cp /data/audit-logs/ obs://dst-bucket/audit-log/ -f -r -u
```

Use `-u` for repeat quarterly transfers. Check object counts with `./obsutil ls obs://dst-bucket/audit-log/` after upload.

## Verify the results

| Data | Check | Expected result |
| --- | --- | --- |
| Bucket objects | Compare `./obsutil ls obs://dst-bucket` with the source | Counts match and sampled objects have matching sizes |
| Backups | Inspect the parallel file system in the OBS console | Sizes match the source and files download successfully |
| Audit logs | Compare counts and total bytes under the SFTP directory and OBS prefix | Totals match and no file is empty |

## Operational notes

- **Credentials.** Protect the obsutil configuration and `/etc/passwd-obsfs` even when keys are stored in encrypted form. Remove temporary credential files and rotate migration keys after completion.
- **Bandwidth.** Estimate public internet bandwidth and traffic costs from the data volume. Consider a dedicated connection or VPN for large transfers.
- **Consistency.** Incremental comparison alone does not prove content equality. Verify overwritten source objects and transfer them again if needed.
- **Endpoint selection.** Check which account and endpoint `obsutil config` targets on a shared host to avoid reversing the transfer.
- **Desktop overhead.** The graphical desktop consumes extra memory. Remove it after the downloads and restore multi-user mode if appropriate.
