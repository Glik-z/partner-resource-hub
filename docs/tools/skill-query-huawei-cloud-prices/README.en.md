---
title: "Skill: Huawei Cloud Catalog Price Query"
date: 2026-12-28
tags: [Migration, Migration Planning, FinOps, Billing Mode]
excerpt: "Query live Huawei Cloud on-demand, monthly and yearly catalog prices."
link: https://github.com/huaweicloud-samples/migration-to-huawei-cloud/tree/main/skills/query-huawei-cloud-prices
linkText: View skill source
---

## Overview

**Huawei Cloud Catalog Price Query** queries the Huawei Cloud international/China calculator in real time for on-demand, monthly and yearly prices and specifications, filtered by product, region and resourceSpecCode, enabling multi-spec comparison.

- Query live catalog prices (on-demand/monthly/yearly)
- Filter by region and resource specification code
- Output spec descriptions and tiered pricing

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud-samples/migration-to-huawei-cloud --skill query-huawei-cloud-prices
```

This skill only queries public Huawei Cloud calculator prices and requires no Huawei Cloud credentials; network access to the international/China calculator is required.

## Example Prompts

```text
Compare on-demand, monthly, and yearly prices of c6.large.2 vs s6.large.2 in cn-north-4.
```

```text
Price for RDS MySQL 8.0 general-purpose 2U4G in cn-north-4?
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | 3 |

## Permissions

- No Huawei Cloud credentials required (public catalog prices)
