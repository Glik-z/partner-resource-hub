---
title: "Skill: SWR Image Sync & Auto Deploy"
date: 2026-12-28
tags: [Migration, Container Migration]
excerpt: "Configure cross-region image sync and auto-deploy triggers to CCE/CCI."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/container/swr/huawei-cloud-swr-image-automation
linkText: View skill source
---

## Overview

**SWR Image Sync & Auto Deploy** provides image automation: cross-region image sync (auto/manual), SWR triggers for auto-deploy to CCE/CCI, and querying sync target regions and job status.

- Cross-region image sync (auto/manual)
- Auto-deploy triggers (CCE/CCI)
- Sync job status query

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-swr-image-automation
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Set up a sync rule to automatically sync the team-alpha/api SWR repo from cn-north-4 to cn-east-3.
```

```text
Auto rolling-deploy team-alpha/api to the prod-cce cluster when it's updated.
```

```text
Check the status of the team-alpha/api sync job from cn-north-4 to cn-east-3.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | ≥ 7.2.2 |

## Permissions

- SWR image sync permissions
- SWR trigger/auto-deploy permissions
