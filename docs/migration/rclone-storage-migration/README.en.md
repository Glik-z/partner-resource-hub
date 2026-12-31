---
title: Migrate files and objects to SFS, OBS and EVS with Rclone
date: 2026-12-29
tags: [Rclone, SFS, OBS, EVS]
excerpt: Choose a transfer path for NAS files, object storage or files on a block volume and verify the result.
---

## When to use Rclone

Rclone is an open-source command-line tool that can copy data repeatedly between source and destination. Through mounted NFS directories, S3-compatible storage and SFTP, it can transfer NAS data, objects and files from block volumes to Huawei Cloud SFS Turbo, OBS and EVS.

This guide covers three transfer paths.

| Storage | Source | Destination | Rclone access |
| --- | --- | --- | --- |
| File | Local or third-party NAS | SFS or SFS Turbo | Local NFS mounts |
| Object | S3-compatible cloud storage | OBS | `s3` |
| Block | Directory on the source server | Mounted EVS directory | `sftp` |

## Architecture

![Transfer paths for NAS, object storage and disk files](./images/step-rclone-solution-architecture.png)

All three paths work without a source agent or vendor-specific migration tool. Remove Rclone when the final transfer and verification are complete.

## Prerequisites

- **File storage.** Prepare a Linux ECS with root access in the SFS Turbo VPC. Obtain both NAS and SFS Turbo mount addresses.
- **Object storage.** Use a Windows or Linux host with access to both endpoints. Gather bucket names, regions, endpoints and access keys for each provider.
- **Block storage.** Enable SSH access on the source and prepare login credentials. Mount EVS on the destination with enough free space for all source data.
- Reserve a migration window. Measure throughput on a small sample before estimating how long the full copy will take.

## Option 1. Copy file storage to SFS or SFS Turbo

#### 1. Create a destination Linux server

Create an ECS in the same VPC as SFS Turbo so the server can mount it over the private network.

#### 2. Mount both file systems

Create separate mount points. Use the NFSv3 options shown below to reduce interruptions from connection timeouts.

```sh
mkdir -p /mnt/src /mnt/dst

# Mount the source NAS
mount -t nfs -o vers=3,timeo=600,noresvport,nolock,tcp <source-nas-address> /mnt/src

# Mount the destination SFS Turbo share
mount -t nfs -o vers=3,timeo=600,noresvport,nolock,tcp <sfs-turbo-address> /mnt/dst
```

Run `df -h` and confirm that both mounts appear.

#### 3. Install Rclone

Download and extract Rclone. Run the binary from the extracted directory or add it to your path.

```sh
wget https://downloads.rclone.org/v1.53.4/rclone-v1.53.4-linux-amd64.zip
unzip rclone-v1.53.4-linux-amd64.zip
```

#### 4. Copy the data

Use `copy` for the first pass. It adds and updates files while preserving destination-only files.

```sh
rclone copy /mnt/src /mnt/dst -P --transfers 32 --checkers 64 --links --create-empty-src-dirs
```

- `-P` displays progress, transfer speed and remaining time.
- `--transfers 32` transfers 32 files concurrently. Try 8 to 16 for spinning disks.
- `--checkers 64` checks 64 entries concurrently.
- `--links` preserves link targets as `.rclonelink` text files.
- `--create-empty-src-dirs` preserves empty source directories.

#### 5. Compare the mounts

With both file systems mounted on the same host, compare their contents directly.

```sh
rclone check /mnt/src /mnt/dst
du -sh /mnt/src /mnt/dst
```

Look for `0 differences found`. If applications continued writing during the copy, repeat step 4 to transfer changes.

## Option 2. Transfer objects to OBS

#### 1. Gather bucket settings

| Setting | Source | Destination |
| --- | --- | --- |
| Bucket | `s-bucket` | `d-bucket` |
| Region | cn-north-4 | cn-south-1 |
| Endpoint | obs.cn-north-4.myhuaweicloud.com | obs.cn-south-1.myhuaweicloud.com |
| Credentials | Source AK/SK | Destination AK/SK |

Grant the access keys the read and write permissions required on the respective buckets. Disable temporary credentials after the migration.

#### 2. Download Rclone

On Windows, extract the official archive and run `rclone.exe` directly.

```text
https://downloads.rclone.org/v1.69.1/rclone-v1.69.1-windows-amd64.zip
```

Find other releases on the [Rclone downloads page](https://rclone.org/downloads/).

#### 3. Configure the source bucket

Open Command Prompt in the extracted directory. Menu numbers vary by release. Use the option names displayed by your version.

1. Run `rclone config` to see existing remotes and the action menu.

   ![Existing remotes and configuration actions](./images/step-01-rclone-config.png)

2. Enter `n` to create a remote and name it `s-bucket`.

3. Choose S3-compatible storage, option `4` in this example.

   ![S3-compatible storage selected](./images/step-02-new-remote-s3.png)

4. Select your provider. Huawei OBS is option `12` here. For an unlisted provider, select **Any other S3 compatible provider**, option `37`.

   ![Generic S3-compatible provider at the end of the list](./images/step-03-s3-compatible-provider.png)

   ![Huawei Object Storage Service selected](./images/step-04-huawei-obs-provider.png)

5. At `env_auth`, press Enter to accept option `1` and enter the AK and SK interactively.

   ![Manual credential entry selected for env_auth](./images/step-05-env-auth-ak.png)

6. Choose the bucket region by number and select or enter its endpoint.

7. Choose the default ACL for newly uploaded objects. This setting only affects subsequent writes. Use `1 private` for private access in this example.

   ![Private object ACL](./images/step-06-acl-private.png)

8. Check the settings and enter `y` to save. Review the `Configuration complete` message and the configuration summary.

   ![Confirmation prompt for the new remote](./images/step-07-config-confirm.png)

The source entry is now in `rclone.conf`. The configuration below stores access keys in plain text. Restrict who can read or receive the file.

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

#### 4. Configure the destination bucket

Repeat the process for `d-bucket` with the destination region, endpoint and credentials. Alternatively, duplicate the source section in `rclone.conf` and replace its name and all provider-specific settings.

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

#### 5. Run the full transfer

Synchronize all objects under the selected source prefix. **Check the destination first.** Use a dedicated prefix or `rclone copy` if unrelated objects share the target.

```sh
rclone sync -P s-bucket:/other-obs/ d-bucket:/huawei-obs/
```

![Statistics after the first full synchronization](./images/step-10-sync-full.png)

The `sync` operation removes destination objects absent from the source within the selected path. In this example the destination scope is `/huawei-obs/`.

#### 6. Transfer incremental changes

Repeat the command while the source remains active. Rclone uses size and modification time to identify changed objects.

```sh
rclone sync -P s-bucket:/other-obs/ d-bucket:/huawei-obs/
```

#### 7. Verify object consistency

Compare sizes and available hashes on both sides. This check leaves destination data unchanged.

```sh
rclone check -P s-bucket:/other-obs/ d-bucket:/huawei-obs/
```

Confirm `0 differences found` and review the matching file count.

![Verification showing zero differences and one matching file](./images/step-11-check.png)

## Option 3. Copy files from block storage to EVS

#### 1. Configure an SFTP remote on the destination

Verify SSH access to the source and gather its public IP or hostname, username and port. Run `rclone config` on the destination and create a new remote.

1. Choose SFTP, option `50` in this release. Follow the menu shown by your installed version.

   ![SFTP in the storage menu](./images/step-12-sftp-protocol.png)

2. Enter the source address, username and port. Enter a password or leave it blank to use ssh-agent.

   ![Source SFTP host, username and port](./images/step-13-sftp-host-user.png)

3. Keep the remaining defaults and save. The list should show an `sftp` remote named `localserver`.

   ![Saved localserver remote using SFTP](./images/step-14-sftp-save.png)

#### 2. Synchronize to EVS

Write the source directory contents to the mounted EVS directory. For large files, `--checksum` compares hashes when supported. Verify the destination path before using `sync`.

```sh
rclone sync localserver:/path/to/your/local/data /mnt/evs_dst -P --transfers 16 --checksum
```

The `--transfers 16` option allows 16 concurrent transfers. Reduce this to 4 to 8 if bandwidth or CPU is limited.

## Verify the results

| Path | Check | Expected result |
| --- | --- | --- |
| File storage to SFS Turbo | `rclone check /mnt/src /mnt/dst` | `0 differences found` and similar `du -sh` totals |
| Objects to OBS | `rclone check -P s-bucket:/other-obs/ d-bucket:/huawei-obs/` | `0 differences found` and matching object counts |
| Block volume files to EVS | Run `rclone check` on the same paths | `0 differences found` and matching directory structures |

A small test reported `Transferred 1 / 1, 100%`, `Checks 3 / 3, 100%` and `Elapsed time 0.3s`. Verify the full production dataset and read a sample before switching workloads.

## Operational notes

- **Credentials.** Remove the temporary configuration containing plain-text keys and rotate or disable migration credentials.
- **Deletion risk.** Use `copy` for a nonempty destination or restrict `sync` to a dedicated prefix.
- **Final pass.** Pause writes before cutover, transfer remaining changes and immediately verify the result.
- **Concurrency.** If storage or network limits cause repeated retries, lower `--transfers` and `--tpslimit`.
- **Links and ownership.** A `.rclonelink` file alone is insufficient for applications that depend on native symbolic links and ownership. Evaluate a file-system-level tool for those workloads.
- **Cleanup.** Release temporary servers and public IPs and remove temporary mounts to avoid ongoing charges.
