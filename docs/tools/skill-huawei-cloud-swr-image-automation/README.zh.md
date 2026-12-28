---
title: "Skill: SWR 镜像自动同步与部署"
date: 2026-12-28
tags: [迁移, 容器与镜像迁移]
excerpt: "配置跨区域镜像同步与自动部署到 CCE/CCI 的触发器。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/container/swr/huawei-cloud-swr-image-automation
linkText: 查看 Skill 源码
---

## 简介

**SWR 镜像自动同步与部署**提供容器镜像自动同步与操作能力，支持跨区域镜像同步（自动/手动）、为 SWR 配置自动部署到 CCE/CCI 的触发器，并可查询同步目标区域与同步任务状态。

- 跨区域镜像同步（自动/手动）
- 自动部署触发器（CCE/CCI）
- 同步任务状态查询

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-swr-image-automation
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
把 cn-north-4 的 SWR 仓库 team-alpha/api 自动同步到 cn-east-3，帮我配一条同步规则。
```

```text
镜像 team-alpha/api 更新后自动滚动发布到 prod-cce 集群。
```

```text
看下 team-alpha/api 从 cn-north-4 同步到 cn-east-3 的任务执行状态。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | ≥ 7.2.2 |

## 权限说明

- SWR 镜像同步相关权限
- SWR 触发器/自动部署相关权限
