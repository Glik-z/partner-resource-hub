---
title: "Skill: Cloud Storage Resource Query (OBS/EVS/Snapshots)"
date: 2026-12-28
tags: [AIOps, Backup & DR, FinOps, Idle Resources]
excerpt: "Read-only query of EVS, OBS, SFS and CBR capacity and mount status."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/storage/obs/huawei-cloud-storage-query
linkText: View skill source
---

## Overview

**Cloud Storage Resource Query (OBS/EVS/Snapshots)** provides read-only retrieval of Huawei Cloud OBS buckets and objects, EVS disks and snapshots, SFS Turbo file systems and CBR backups, outputting volume capacity and mount-status inventories.

- EVS disks, snapshots and quotas
- OBS buckets, objects and policies
- SFS Turbo file systems
- CBR vaults and policies

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-storage-query
```

After installation, run the bundled environment check (`scripts/check_env.sh`) to install dependencies and validate credentials; configure credentials via `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK`. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
List all my EVS disks with mount status and capacity.
```

```text
Show the objects and lifecycle policy in the obs-app bucket.
```

```text
Inventory all CBR vaults and their backup policies.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | ≥ 3.6 |
| Huawei Cloud Python SDK | Latest |

## Permissions

- EVS read-only
- OBS read-only
- SFS read-only
- CBR read-only
