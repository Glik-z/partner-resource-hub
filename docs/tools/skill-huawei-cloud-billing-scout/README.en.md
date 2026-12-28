---
title: "Skill: Cloud Billing Scout & Spend Analysis"
date: 2026-12-28
tags: [FinOps, Billing Mode, Bill Tracking]
excerpt: "Query Huawei Cloud balance, monthly bills and cost attribution in one view."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/bss/billing/huawei-cloud-billing-scout
linkText: View skill source
---

## Overview

**Cloud Billing Scout & Spend Analysis** is an official Huawei Cloud BSS billing query skill that produces a one-page, read-only financial briefing via hcloud, so teams can quickly see where money is spent.

- Real-time balance, arrears and month-to-date spend
- Monthly bill details and per-product cost attribution
- Voucher, stored-value card and resource pack balances
- Enterprise main-account and partner reconciliation

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-billing-scout
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
How much did I spend on Huawei Cloud this month, and on which products?
```

```text
Check my account balance and whether I have any arrears.
```

```text
Reconcile my November bill and tell me the remaining voucher and stored-value balances.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | ≥ 7.2.2 |

## Permissions

- BSS billing read-only IAM policy
