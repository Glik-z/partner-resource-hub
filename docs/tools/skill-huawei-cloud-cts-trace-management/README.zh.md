---
title: "Skill: CTS 云审计追踪与日志检索"
date: 2026-12-28
tags: [安全合规, 审计留存]
excerpt: "检索华为云 CTS 审计追踪日志，定位敏感变更与高危操作。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/monitoring/cts/huawei-cloud-cts-trace-management
linkText: 查看 Skill 源码
---

## 简介

**CTS 云审计追踪与日志检索**对接华为云云审计服务 CTS，支持追踪器生命周期管理，并按时间范围、操作人、云服务类型及危险级别检索系统追踪日志，实时定位敏感配置变更与高危运维行为。

- 追踪器列举/创建/删除
- 审计事件查询与分析（按时间/用户/服务）
- 关键事件通知与保留策略合规分析

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-cts-trace-management
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
查一下昨天有没有人删过 cn-north-4 的安全组。
```

```text
列出账户下所有 CTS 追踪器，看看保留策略。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | 最新版 |

## 权限说明

- CTS ReadOnlyAccess（查询与分析）
- CTS Administrator（创建/删除追踪器与通知）
