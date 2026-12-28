---
title: "Skill: 云存储资源查询（OBS/EVS/快照）"
date: 2026-12-28
tags: [智能运维（AIOps）, 备份与灾备, FinOps, 闲置资源排查]
excerpt: "只读查询 EVS、OBS、SFS 与 CBR 的容量与挂载状态。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/storage/obs/huawei-cloud-storage-query
linkText: 查看 Skill 源码
---

## 简介

**云存储资源查询（OBS/EVS/快照）** 提供对华为云 OBS 存储桶及对象、EVS 云硬盘与快照、SFS Turbo 文件系统及 CBR 备份的深度只读检索，输出存储卷容量与挂载状态清单，为容灾备份编排提供数据底座。

- EVS 云硬盘、快照、配额
- OBS 桶、对象、策略
- SFS Turbo 文件系统
- CBR 备份库与策略

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-storage-query
```

安装后运行 Skill 自带的环境检查脚本（`scripts/check_env.sh`）自动完成依赖安装与凭据校验；凭据通过环境变量 `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK` 配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
列出账号下所有云硬盘和它们的挂载状态、容量。
```

```text
看下 obs-app 桶里有哪些对象和生命周期策略。
```

```text
盘点所有 CBR 备份库和它们的备份策略。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | ≥ 3.6 |
| 华为云 Python SDK | 最新版 |

## 权限说明

- EVS 只读权限
- OBS 只读权限
- SFS 只读权限
- CBR 只读权限
