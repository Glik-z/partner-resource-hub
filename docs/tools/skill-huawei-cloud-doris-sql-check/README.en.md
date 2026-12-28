---
title: "Skill: Apache Doris SQL Syntax & Specification Check"
date: 2026-12-28
tags: [Big Data, Data Warehouse]
excerpt: "Check Apache Doris SQL syntax and standards to avoid inefficient queries."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/bigdata/mrs/huawei-cloud-doris-sql-check
linkText: View skill source
---

## Overview

**Apache Doris SQL Syntax & Specification Check** uses the Doris 3.1.4 Nereids grammar engine to strictly validate and check complex OLAP queries, preventing inefficient queries from overloading Doris BE nodes.

- Syntax check: keywords, statement structure, clause completeness and Doris-specific syntax
- Specification check: object design, data operation and naming conventions
- Built-in Doris tokenizer and recursive-descent parser covering 100+ statement types

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-doris-sql-check
```

This skill runs local static analysis and requires no Huawei Cloud credentials.

## Example Prompts

```text
Check if this Doris SQL is valid: SELECT * FROM orders WHERE dt='2026-05-01';
```

```text
Does this DDL for ads_user_profile follow our development standards: CREATE TABLE ads_user_profile (user_id BIGINT NOT NULL, city VARCHAR(64)) DUPLICATE KEY(user_id) DISTRIBUTED BY HASH(user_id) BUCKETS 10;
```

```text
Review whether this Doris query has a partition-pruning problem: SELECT * FROM orders WHERE substr(dt,1,7)='2026-05';
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | ≥ 3.8 |

## Permissions

- No Huawei Cloud credentials required (local static analysis)
