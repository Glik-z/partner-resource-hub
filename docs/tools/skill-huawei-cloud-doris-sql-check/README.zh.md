---
title: "Skill: Doris 实时数仓 SQL 规范性分析"
date: 2026-12-28
tags: [大数据, 数仓运维]
excerpt: "对 Apache Doris SQL 做语法与规范检查，规避低效查询。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/bigdata/mrs/huawei-cloud-doris-sql-check
linkText: 查看 Skill 源码
---

## 简介

**Doris 实时数仓 SQL 规范性分析**基于 Apache Doris 3.1.4 Nereids 语法树引擎，对 OLAP 复杂查询进行严格语法校验与规范检查，预防低效查询拖垮 Doris BE 计算节点。

- 语法检查：关键字、语句结构、子句完整性及 Doris 专有语法
- 规范检查：对象设计、数据操作与命名规范
- 内置 Doris 分词器与递归下降解析器，支持 100+ 语句类型

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-doris-sql-check
```

本 Skill 为本地静态分析，无需华为云凭据。

## 示例提示词

```text
帮我检查这段 Doris SQL 语法对不对：SELECT * FROM orders WHERE dt='2026-05-01';
```

```text
帮我看看这个 ads_user_profile 建表语句符不符合开发规范：CREATE TABLE ads_user_profile (user_id BIGINT NOT NULL, city VARCHAR(64)) DUPLICATE KEY(user_id) DISTRIBUTED BY HASH(user_id) BUCKETS 10;
```

```text
审查这条 Doris 查询有没有分区裁剪问题：SELECT * FROM orders WHERE substr(dt,1,7)='2026-05';
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | ≥ 3.8 |

## 权限说明

- 无需 Huawei Cloud 凭据（本地静态分析）
