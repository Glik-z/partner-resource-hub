---
title: "Skill: CCE 云容器引擎 K8s 事件深度分析"
date: 2026-12-28
tags: [智能运维（AIOps）, 根因分析]
excerpt: "查询并分析 CCE 集群 Kubernetes Events，定位告警根因。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/container/cce/huawei-cloud-cce-kubernetes-event-analyzer
linkText: 查看 Skill 源码
---

## 简介

**CCE 云容器引擎 K8s 事件深度分析**基于华为云 CCE 集群智能查询与分析 Kubernetes Events，精准捕获失败类警告事件，并可关联 LTS 历史事件，进行集群与命名空间维度的模式识别与根因诊断。

- 查询当前与历史 K8s 事件
- 警告事件模式识别与根因诊断
- 关联 LTS 事件

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-cce-kubernetes-event-analyzer
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
看下 prod-cce 集群最近有没有 FailedScheduling 事件。
```

```text
payment 命名空间里 Pod 一直 ImagePullBackOff，帮我查原因。
```

```text
结合 LTS 历史事件，定位 prod-cce 里 Pod 反复重启的根因。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | ≥ 3.8 |
| hcloud (KooCLI) | 最新版 |
| kubectl | 最新版 |
| kubectl-cce | 最新版 |

## 权限说明

- K8s Events 只读权限（目标命名空间/集群 get、list）
- CCE 相关只读权限
