---
title: "Skill: SMS Host Migration Assistant"
date: 2026-12-28
tags: [Migration, Host Migration]
excerpt: "Migrate physical and third-party cloud hosts to Huawei Cloud ECS."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/solution/migration/huawei-cloud-sms-host-migrator
linkText: View skill source
---

## Overview

**SMS Host Migration Assistant** migrates physical, VMware, KVM and third-party cloud hosts (Alibaba ECS, Tencent CVM, AWS EC2) to Huawei Cloud ECS or Flexus X, automating agent deployment, pre-migration checks, target mapping, block-level incremental sync and cutover.

- Source discovery and SMS Agent deployment
- Pre-migration compatibility checks
- Full + incremental replication and cutover

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-sms-host-migrator
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Create a migration task from AWS EC2 i-0abc123 to Huawei Cloud ECS and run pre-checks.
```

```text
Check the incremental sync progress of sms-task-01 and prepare cutover.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | Latest |
| Source host dependencies | — |

## Permissions

- SMS migration permissions (create/query migration tasks)
- Target security group must allow specified ports from source IP (22 / 8899 / 8900, etc.)
