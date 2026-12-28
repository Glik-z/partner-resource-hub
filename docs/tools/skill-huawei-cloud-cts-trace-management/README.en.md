---
title: "Skill: CTS Audit Trace & Log Search"
date: 2026-12-28
tags: [Security, Audit]
excerpt: "Search Huawei Cloud CTS audit traces to locate sensitive changes and risky operations."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/monitoring/cts/huawei-cloud-cts-trace-management
linkText: View skill source
---

## Overview

**CTS Audit Trace & Log Search** connects to Huawei Cloud CTS to manage tracker lifecycle and search audit traces by time range, operator, cloud service and risk level, pinpointing sensitive configuration changes and high-risk operations.

- List/create/delete trackers
- Query and analyze audit events by time/user/service
- Key event notifications and retention compliance analysis

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-cts-trace-management
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Did anyone delete a security group in cn-north-4 yesterday?
```

```text
List all CTS trackers in my account and their retention policy.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | Latest |

## Permissions

- CTS ReadOnlyAccess (query and analysis)
- CTS Administrator (create/delete trackers and notifications)
