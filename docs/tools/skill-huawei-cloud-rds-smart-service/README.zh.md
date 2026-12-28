---
title: "Skill: RDS 关系型数据库全场景智能诊断"
date: 2026-12-28
tags: [智能运维（AIOps）, 根因分析, 监控与异常检测]
excerpt: "覆盖多引擎的 RDS 智能诊断：慢 SQL、巡检、调参与备份恢复。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/storage/rds/huawei-cloud-rds-smart-service
linkText: 查看 Skill 源码
---

## 简介

**RDS 关系型数据库全场景智能诊断**覆盖 MySQL、PostgreSQL、SQL Server、MariaDB、GaussDB for MySQL、TaurusDB 等引擎，提供慢 SQL 优化、执行计划解读、索引推荐、实例日常巡检、主备切换与主从延迟排查、参数调优及快照备份恢复指导。

- 慢 SQL 分析与执行计划/索引优化
- 实例巡检、重启、规格变更、磁盘扩容、主备切换
- 故障定位、参数调优、备份恢复

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-rds-smart-service
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
分析下 rds-order-01 这台 MySQL 最慢的几条 SQL，给下索引建议。
```

```text
给 rds-user-02 做一次健康巡检。
```

```text
主库 mysql-prod 的主从延迟一直在涨，帮我排查。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | 最新版 |
| Python | ≥ 3.8 |
| huaweicloudsdkrds | 最新版 |

## 权限说明

- RDS 读权限（查询/巡检）
- RDS 写权限（重启/规格变更/切换等变更操作）
