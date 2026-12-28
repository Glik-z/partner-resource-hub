---
title: "Skill: LTS Log Inspection & Traffic Analysis"
date: 2026-12-28
tags: [AIOps, Root Cause]
excerpt: "Analyze LTS log traffic, TOP-N and pipeline breaks to find root causes."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/monitoring/lts/huawei-cloud-lts-log-inspector
linkText: View skill source
---

## Overview

**LTS Log Inspection & Traffic Analysis** focuses on LTS log traffic statistics and deep diagnosis: histogram queries, TOP-N traffic stats, single-log context, host-group collection status inspection, pipeline-break/log-flood root cause analysis and OBS bulk export.

- Log traffic histogram and TOP-N statistics
- Single-log context backtracking
- Collection status inspection and pipeline-break root cause
- OBS bulk export

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-lts-log-inspector
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Show the last 24h traffic histogram of the order-service log stream.
```

```text
Log collection for the web-group looks broken, find out why.
```

```text
Export the last 7 days of app-logs to OBS bucket my-log-backup.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | Latest |

## Permissions

- LTS read-only (log search and statistics)
- LTS transfer write (create/delete OBS transfers)
