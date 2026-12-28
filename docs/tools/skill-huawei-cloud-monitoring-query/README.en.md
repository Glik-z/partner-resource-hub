---
title: "Skill: CES Cloud Monitoring Query"
date: 2026-12-28
tags: [AIOps, Monitoring]
excerpt: "Read-only query of CES alarm rules, history, templates, dashboards and EPS."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/monitoring/ops/huawei-cloud-monitoring-query
linkText: View skill source
---

## Overview

**CES Cloud Monitoring Query** integrates Huawei Cloud CES and EPS to read-only query alarm rules, alarm history, templates, dashboards, notification masks and enterprise project information in a unified monitoring view.

- Alarm rules, history and templates
- Dashboards and notification masks
- Enterprise project (EPS) info (management plane, no raw metric points)

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-monitoring-query
```

After installation, run the bundled environment check (`scripts/check_env.sh`) to install dependencies and validate credentials; configure credentials via `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK`. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
List the alarm rules that are currently firing.
```

```text
Show the alarm history for the last 24 hours.
```

```text
What enterprise projects do I have and what are their quotas?
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | ≥ 3.6 |
| Huawei Cloud Python SDK | Latest |

## Permissions

- CES read-only (alarm rules/history/templates/dashboards)
- EPS enterprise project read-only
