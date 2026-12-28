---
title: "Skill: Elastic IP Idle Detection & Cost Optimization"
date: 2026-12-28
tags: [FinOps, Idle Resources]
excerpt: "Scan all regions for idle unbound EIPs, estimate waste and optimize cost."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/network/eip/huawei-cloud-eip-cost-optimizer
linkText: View skill source
---

## Overview

**Elastic IP Idle Detection & Cost Optimization** scans EIP binding status and traffic usage across all regions with the hcloud CLI, identifies idle unbound EIPs that are still billed, and produces cost-optimization reports.

- List EIPs and status across regions
- Detect idle/unbound EIPs with idle duration and accumulated cost
- Generate text / HTML / JSON cost reports
- Idle monitoring with webhook/email alerts
- Operation audit logging

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-eip-cost-optimizer
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Scan all regions for unbound idle EIPs and estimate how much they've cost.
```

```text
Generate an EIP cost report for the cn-north-4 region.
```

```text
Send a daily alert for EIPs idle over 14 days to ops@example.com.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | ≥ 7.0 |
| jq | Latest |
| bc | Latest |
| curl | Latest |

## Permissions

- EIP / VPC read-only (query EIPs and bindings)
