---
title: "Skill: Cloud Computing Resource Query"
date: 2026-12-28
tags: [FinOps, Idle Resources]
excerpt: "Read-only inventory of ECS and BMS/IMS/AS/CCE/DeH computing resources."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/computing/ops/huawei-cloud-computing-query
linkText: View skill source
---

## Overview

**Cloud Computing Resource Query** read-only retrieves ECS instance status, flavors, lifecycle attributes and shutdown duration across all regions, quickly filtering stopped instances, and covers BMS, IMS, AS, CCE and DeH.

- ECS instances, flavors, keypairs, quotas
- BMS/IMS/AS/CCE/DeH queries
- Quickly filter stopped/idle instances

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-computing-query
```

After installation, run the bundled environment check (`scripts/check_env.sh`) to install dependencies and validate credentials; configure credentials via `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK`. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
List all stopped ECS instances and how long they've been off.
```

```text
Inventory all ECS instances and flavor distribution in cn-north-4.
```

```text
Show my CCE clusters and their nodes.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | ≥ 3.6 |
| Huawei Cloud Python SDK | Latest |

## Permissions

- ECS / BMS / IMS / AS / CCE / DeH read-only
