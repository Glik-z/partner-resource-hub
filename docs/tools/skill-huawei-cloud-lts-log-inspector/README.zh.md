---
title: "Skill: LTS 日志深度巡检与异常流量分析"
date: 2026-12-28
tags: [智能运维（AIOps）, 根因分析]
excerpt: "分析 LTS 日志流量、TOP-N 与采集断流，定位异常根因。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/monitoring/lts/huawei-cloud-lts-log-inspector
linkText: 查看 Skill 源码
---

## 简介

**LTS 日志深度巡检与异常流量分析**专用于 LTS 日志流量统计与深度诊断，支持直方图查询、TOP-N 流量统计、单条日志上下文回溯、主机组采集状态巡检、采集断流/日志刷屏根因分析，以及 OBS 批量导出转储。

- 日志流量直方图与 TOP-N 统计
- 单条日志上下文回溯
- 采集状态巡检与断流根因分析
- OBS 批量导出

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-lts-log-inspector
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
看下 order-service 这条日志流最近 24 小时的流量直方图。
```

```text
web-group 主机组的日志采集好像断了，帮我查下原因。
```

```text
把 app-logs 最近 7 天的日志导出到 OBS 桶 my-log-backup。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | 最新版 |

## 权限说明

- LTS 只读权限（日志检索与统计）
- LTS 转储写权限（OBS 转储创建/删除）
