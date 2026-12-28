---
title: "Skill: LTS 云日志服务全生命周期管理"
date: 2026-12-28
tags: [智能运维（AIOps）, 根因分析]
excerpt: "管理 LTS 日志组、日志流、索引、转储与告警规则。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/monitoring/lts/huawei-cloud-lts-manage
linkText: 查看 Skill 源码
---

## 简介

**LTS 云日志服务全生命周期管理**通过 hcloud 管理华为云 LTS 的日志组、日志流、索引配置、转储任务以及关键字/SQL 告警规则，提供日志快速检索、结构化日志分析与故障诊断定位能力。

- 日志组/日志流管理
- 索引配置与转储任务
- 关键字/SQL 告警规则管理
- 日志检索与结构化分析

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-lts-manage
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
给 order-service 建一个日志组和日志流。
```

```text
查一下 app-logs 日志组最近 1 小时的 ERROR 日志。
```

```text
给 payment-service 配一条错误日志超过 100 条就告警的规则。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | 最新版 |

## 权限说明

- LTS 日志组/日志流/索引/转储相关读写权限
- 关键字/SQL 告警规则相关权限
