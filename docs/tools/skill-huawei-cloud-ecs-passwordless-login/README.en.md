---
title: "Skill: ECS Passwordless Login"
date: 2026-12-28
tags: [AIOps, Batch Ops]
excerpt: "Configure temporary passwordless SSH login to ECS via COC with auto key cleanup."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/computing/ecs/huawei-cloud-ecs-passwordless-login
linkText: View skill source
---

## Overview

**ECS Passwordless Login** uses Huawei Cloud IAM and COC to configure temporary passwordless SSH login to ECS: automated IAM agency authorization, SSH key generation, batch COC script deployment to one or many instances, connectivity testing and auto-cleanup after ~60 seconds.

- Temporary passwordless SSH login, no static key leakage
- Single or batch multi-instance ECS
- Automatic cleanup of keys on both local and remote

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-ecs-passwordless-login
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Configure temporary passwordless login for web-01, web-02 and web-03 and test connectivity.
```

```text
Deploy a temporary SSH key to db-server-03 via COC and clean it up afterward.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | Latest |
| ssh-keygen (OpenSSH) | Latest |

## Permissions

- IAM agency creation
- COC operation permissions
- Target ECS permissions
