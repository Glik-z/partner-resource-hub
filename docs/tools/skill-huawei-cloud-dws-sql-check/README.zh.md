---
title: "Skill: DWS 数仓 SQL 检查"
date: 2026-12-28
tags: [大数据, 数仓运维, 数据同步, 规格推荐]
excerpt: "对华为云 DWS 数仓 SQL 做语法与规范检查并给出改写建议。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/bigdata/dws/huawei-cloud-dws-sql-check
linkText: 查看 Skill 源码
---

## 简介

**DWS 数仓 SQL 检查**是面向华为云数据仓库 DWS 的全功能 SQL 诊断工具，基于 gram.y 语法定义进行语法与规范检查，并可检测分布式表数据倾斜隐患、JOIN 广播与重分布性能问题。

- 语法检查：关键字、结构、子句完整性及 DWS 语法兼容性
- 规范检查：对象设计、数据操作与命名规范
- 内置 594 关键字分词器，支持 160+ 语句类型
- 输出重写改写建议

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-dws-sql-check
```

本 Skill 为本地静态分析，无需华为云凭据。

## 示例提示词

```text
检查这段 DWS SQL 语法，语句里用到了 DISTRIBUTE BY：SELECT region, sum(amount) FROM sales_fact GROUP BY region DISTRIBUTE BY region;
```

```text
看下 sales_fact 这张表的建表语句有没有数据倾斜风险：CREATE TABLE sales_fact (id BIGINT, region VARCHAR(32), amount NUMERIC(18,2)) WITH (ORIENTATION=COLUMN, DISTRIBUTION=HASH(id));
```

```text
审查这条多表 JOIN 查询，给出改写建议：SELECT * FROM sales_fact f JOIN dim_region r ON f.region_id = r.id WHERE f.dt='2026-05-01';
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | ≥ 3.8 |

## 权限说明

- 无需 Huawei Cloud 凭据（本地静态分析）
