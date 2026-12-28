---
title: "Skill: CCE 集群迁移助手"
date: 2026-12-28
tags: [迁移, 容器与镜像迁移]
excerpt: "将开源或第三方 K8s 工作负载智能迁移至华为云 CCE。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/container/cce/huawei-cloud-cce-cluster-migrator
linkText: 查看 Skill 源码
---

## 简介

**CCE 集群迁移助手**自动化将标准开源 K8s 或第三方云容器集群的 YAML 工作负载、Ingress、ConfigMap、Secret 与存储卷（EVS/SFS Turbo/OBS）智能适配并一键迁移到华为云 CCE，并借助 Velero 完成备份恢复与流量割接。

- 源集群评估与 CCE 规格规划
- 镜像同步到 SWR、PV/PVC 迁移
- ConfigMap/Secret 迁移与流量割接

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-cce-cluster-migrator
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
评估下 prod-k8s 集群的节点数和工作负载规模，帮我规划 cn-north-4 目标 CCE 集群的规格。
```

```text
把 prod-k8s 里 default 和 web 两个命名空间的 PV/PVC、ConfigMap 迁移到 CCE 的 prod-cce 集群并割接流量。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | 最新版 |
| kubectl | 最新版 |
| velero / k8clone | 最新版 |
| skopeo / image-migrator | 最新版 |

## 权限说明

- CCEFullPolicy（或 CCEMigrationOperatorCustomPolicy）
- SWRFullAccessPolicy
- EVSFullAccessPolicy
- VPCFullAccessPolicy
- ELBFullAccessPolicy
