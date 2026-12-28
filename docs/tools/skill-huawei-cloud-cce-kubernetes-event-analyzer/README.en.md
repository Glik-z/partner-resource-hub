---
title: "Skill: CCE Kubernetes Event Analyzer"
date: 2026-12-28
tags: [AIOps, Root Cause]
excerpt: "Query and analyze Kubernetes Events in CCE clusters to find root causes."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/container/cce/huawei-cloud-cce-kubernetes-event-analyzer
linkText: View skill source
---

## Overview

**CCE Kubernetes Event Analyzer** intelligently queries and analyzes Kubernetes Events in Huawei Cloud CCE, capturing failure warnings and correlating LTS historical events for pattern recognition and root-cause diagnosis by cluster and namespace.

- Query current and historical K8s events
- Warning-event pattern recognition and root-cause diagnosis
- Correlate with LTS events

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-cce-kubernetes-event-analyzer
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Are there recent FailedScheduling events in the prod-cce cluster?
```

```text
Pods in the payment namespace keep hitting ImagePullBackOff, find out why.
```

```text
Use LTS history to diagnose why pods in prod-cce keep restarting.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | ≥ 3.8 |
| hcloud (KooCLI) | Latest |
| kubectl | Latest |
| kubectl-cce | Latest |

## Permissions

- K8s Events read-only (get/list in target namespace/cluster)
- CCE read-only permissions
