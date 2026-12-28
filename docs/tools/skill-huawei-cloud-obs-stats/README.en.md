---
title: "Skill: OBS Storage & Request Usage Statistics"
date: 2026-12-28
tags: [AIOps, Monitoring]
excerpt: "Statistics on OBS bucket capacity, object counts, traffic and requests."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/storage/obs/huawei-cloud-obs-stats
linkText: View skill source
---

## Overview

**OBS Storage & Request Usage Statistics** queries Huawei Cloud OBS bucket capacity trends and usage, including storage-class distribution, object counts, upload/download traffic and Get/Put request frequency, supporting capacity planning and cost accounting.

- Bucket list with capacity and object counts
- Intranet/extranet download traffic with MoM comparison
- Total requests with MoM comparison

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-obs-stats
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
List the capacity and object count of all my OBS buckets.
```

```text
Calculate the OBS download traffic for last month with month-over-month comparison.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | ≥ 3.2.0 |
| obsutil | ≥ 5.5.0 |

## Permissions

- OBS read-only (bucket list/bucket details/object get)
- CES read-only (metric queries)
