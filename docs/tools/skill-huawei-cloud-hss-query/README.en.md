---
title: "Skill: HSS Host Security Query"
date: 2026-12-28
tags: [Security, Host Security]
excerpt: "Read-only query of HSS host protection, vulnerabilities, baselines and logins."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/security/hss/huawei-cloud-hss-query
linkText: View skill source
---

## Overview

**HSS Host Security Query** connects to Huawei Cloud HSS to read-only query host protection status, high-risk vulnerabilities, baseline compliance deductions, ransomware protection and abnormal login events, giving a security risk posture view.

- Host protection and online status
- Host and vulnerability risk lists (CVE/system/app)
- Baseline compliance and ransomware protection status
- Abnormal login event search

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-hss-query
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Is HSS protection on web-server-01 healthy?
```

```text
List high-risk vulnerabilities on all hosts in cn-north-4.
```

```text
Show recent abnormal login events on prod-web-01.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | Latest |

## Permissions

- HSS read-only (query hosts, vulnerabilities, baselines, events)
- HSS write permission (only for handling alerts)
