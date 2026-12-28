---
title: "Skill: SMS 主机迁移助手"
date: 2026-12-28
tags: [迁移, 主机迁移]
excerpt: "将物理机与其他云主机平滑迁移至华为云 ECS。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/solution/migration/huawei-cloud-sms-host-migrator
linkText: 查看 Skill 源码
---

## 简介

**SMS 主机迁移助手**支持物理机、VMware、KVM 及其他云主机（阿里云 ECS、腾讯云 CVM、AWS EC2）平滑迁移至华为云 ECS 或 Flexus X，自动下发迁移 Agent、执行源端环境预检查、配置目标端映射、启动块级增量同步与一键割接。

- 源端发现与 SMS Agent 部署
- 迁移前兼容性预检
- 全量+增量复制与割接

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-sms-host-migrator
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
创建一个从 AWS EC2 i-0abc123 到华为云 ECS 的迁移任务并做预检。
```

```text
看下 sms-task-01 的增量同步进度，准备割接。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | 最新版 |
| 源端依赖 | — |

## 权限说明

- SMS 迁移所需权限（创建/查询迁移任务）
- 目标安全组放通源端 IP 的指定端口（22 / 8899 / 8900 等）
