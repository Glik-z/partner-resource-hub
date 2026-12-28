---
title: "Skill: LTS Log Service Lifecycle Management"
date: 2026-12-28
tags: [AIOps, Root Cause]
excerpt: "Manage LTS log groups, streams, indices, transfers and alarm rules."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/monitoring/lts/huawei-cloud-lts-manage
linkText: View skill source
---

## Overview

**LTS Log Service Lifecycle Management** manages Huawei Cloud LTS log groups, streams, index configs, transfer tasks and keyword/SQL alarm rules via hcloud, with fast log search, structured analysis and fault localization.

- Log group / log stream management
- Index configuration and transfer tasks
- Keyword/SQL alarm rule management
- Log search and structured analysis

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-lts-manage
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Create a log group and log stream for order-service.
```

```text
Search the app-logs group for ERROR logs in the last hour.
```

```text
Set an alarm on payment-service when errors exceed 100.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | Latest |

## Permissions

- LTS log group/stream/index/transfer read-write permissions
- Keyword/SQL alarm rule permissions
