---
title: "Skill: SWR Image Management"
date: 2026-12-28
tags: [Migration, Container Migration]
excerpt: "Manage SWR organizations, repositories, image tags and pull/push credentials."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/container/swr/huawei-cloud-swr-image-management
linkText: View skill source
---

## Overview

**SWR Image Management** provides full lifecycle management of Huawei Cloud SWR organizations and repositories, including org creation, pull/push authorization, image version listing, vulnerability scan assessment and tag cleanup.

- Organization (namespace) and repository management
- Image version/tag management
- Obtain docker login credentials and quota query

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-swr-image-management
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Create a SWR organization named team-alpha for my project.
```

```text
Get temporary docker login credentials for swr.cn-north-4.myhuaweicloud.com.
```

```text
List the tags of team-alpha/nginx and clean up the old ones.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | ≥ 7.2.2 |

## Permissions

- SWR organization/repository/image read-write permissions (per operation)
