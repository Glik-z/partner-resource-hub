---
title: "Skill: IAM Query (Users, Credentials & Policies)"
date: 2026-12-28
tags: [Security, IAM]
excerpt: "Read-only query of IAM users, groups, policies, AK/SK and MFA status."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/security/iam/huawei-cloud-iam-query
linkText: View skill source
---

## Overview

**IAM Query (Users, Credentials & Policies)** read-only queries Huawei Cloud IAM resources, covering users, groups, policies, agencies, AK/SK, MFA devices, login/password/ACL policies, security compliance and account quotas.

- Users, groups and policy queries
- AK/SK, MFA and password policy status
- Agency and permission relationships, compliance checks

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-iam-query
```

After installation, run the bundled environment check (`scripts/check_env.sh`) to install dependencies and validate credentials; configure credentials via `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK`. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
List all AK/SK keys that haven't been rotated in 90 days.
```

```text
Which policies are attached to user zhangsan?
```

```text
Which users in my account don't have MFA enabled?
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | ≥ 3.6 |
| Huawei Cloud Python SDK | Latest |

## Permissions

- IAM read-only (users/groups/policies/agencies/AK-SK/MFA)
