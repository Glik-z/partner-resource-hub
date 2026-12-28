---
title: "Skill: 云计算资源查询"
date: 2026-12-28
tags: [FinOps, 闲置资源排查]
excerpt: "只读盘点全区域 ECS 及 BMS/IMS/AS/CCE/DeH 计算资源。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/computing/ops/huawei-cloud-computing-query
linkText: 查看 Skill 源码
---

## 简介

**云计算资源查询**只读检索全区域 ECS 弹性云服务器的运行状态、规格、生命周期属性与关机时长等元数据，快速筛选 stopped 状态实例清单，并覆盖 BMS、IMS、AS、CCE、DeH 等计算资源。

- ECS 实例、规格、密钥对、配额
- BMS/IMS/AS/CCE/DeH 查询
- 快速筛选关机/闲置实例

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-computing-query
```

安装后运行 Skill 自带的环境检查脚本（`scripts/check_env.sh`）自动完成依赖安装与凭据校验；凭据通过环境变量 `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK` 配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
列出所有处于关机状态的 ECS 以及关机时长。
```

```text
盘点 cn-north-4 区域所有 ECS 实例和规格分布。
```

```text
看下我的 CCE 集群和节点清单。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | ≥ 3.6 |
| 华为云 Python SDK | 最新版 |

## 权限说明

- ECS / BMS / IMS / AS / CCE / DeH 只读权限
