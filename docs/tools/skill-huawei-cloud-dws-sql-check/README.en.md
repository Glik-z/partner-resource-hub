---
title: "Skill: DWS SQL Syntax & Specification Check"
date: 2026-12-28
tags: [Big Data, Data Warehouse, Data Sync, Sizing]
excerpt: "Check DWS data-warehouse SQL syntax and standards with rewrite suggestions."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/bigdata/dws/huawei-cloud-dws-sql-check
linkText: View skill source
---

## Overview

**DWS SQL Syntax & Specification Check** is a full-featured SQL diagnostics tool for Huawei Cloud DWS. Based on gram.y syntax definitions, it performs syntax and specification checks and flags distributed-table skew and JOIN broadcast/redistribution issues.

- Syntax check: keywords, structure, clause completeness and DWS syntax compatibility
- Specification check: object design, data operation and naming conventions
- Built-in 594-keyword tokenizer covering 160+ statement types
- Rewrite suggestions

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-dws-sql-check
```

This skill runs local static analysis and requires no Huawei Cloud credentials.

## Example Prompts

```text
Check the syntax of this DWS SQL that uses DISTRIBUTE BY: SELECT region, sum(amount) FROM sales_fact GROUP BY region DISTRIBUTE BY region;
```

```text
Does this DDL for sales_fact have data-skew risks: CREATE TABLE sales_fact (id BIGINT, region VARCHAR(32), amount NUMERIC(18,2)) WITH (ORIENTATION=COLUMN, DISTRIBUTION=HASH(id));
```

```text
Review this multi-table JOIN query and suggest rewrites: SELECT * FROM sales_fact f JOIN dim_region r ON f.region_id = r.id WHERE f.dt='2026-05-01';
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | ≥ 3.8 |

## Permissions

- No Huawei Cloud credentials required (local static analysis)
