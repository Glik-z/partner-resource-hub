---
title: "Skill: RDS Full-Scenario Intelligent Service"
date: 2026-12-28
tags: [AIOps, Root Cause, Monitoring]
excerpt: "Intelligent RDS diagnostics across engines: slow SQL, inspection, tuning and backup."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/storage/rds/huawei-cloud-rds-smart-service
linkText: View skill source
---

## Overview

**RDS Full-Scenario Intelligent Service** covers MySQL, PostgreSQL, SQL Server, MariaDB, GaussDB for MySQL and TaurusDB, providing slow-SQL optimization, execution-plan reading, index recommendation, instance inspection, failover/replication diagnosis, parameter tuning and backup/restore guidance.

- Slow-SQL analysis with execution-plan/index optimization
- Instance inspection, restart, resize, disk expansion, failover
- Fault localization, parameter tuning, backup/restore

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-rds-smart-service
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Analyze the slowest SQL on rds-order-01 and suggest indexes.
```

```text
Run a health inspection on rds-user-02.
```

```text
Replication lag on mysql-prod keeps growing, help me diagnose it.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | Latest |
| Python | ≥ 3.8 |
| huaweicloudsdkrds | Latest |

## Permissions

- RDS read (query/inspection)
- RDS write (restart/resize/failover and other changes)
