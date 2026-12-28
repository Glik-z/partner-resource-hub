---
title: "Skill: OBS 对象存储容量与请求用量统计"
date: 2026-12-28
tags: [智能运维（AIOps）, 监控与异常检测]
excerpt: "统计 OBS 存储桶容量、对象数、流量与请求用量。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/storage/obs/huawei-cloud-obs-stats
linkText: 查看 Skill 源码
---

## 简介

**OBS 对象存储容量与请求用量统计**查询华为云 OBS 存储桶的容量走势与用量统计，包括标准/低频/归档存储量分布、对象总数、上传下载网络流量及 Get/Put 请求频次，为存储容量规划与费用核算提供数据支撑。

- 桶列表及容量、对象数
- 内外网下载流量与月环比
- 请求总数与月环比

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-obs-stats
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
列出我账号下所有 OBS 桶的容量和对象数。
```

```text
统计最近一个月的 OBS 下载流量，和上月做环比。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | ≥ 3.2.0 |
| obsutil | ≥ 5.5.0 |

## 权限说明

- OBS 只读权限（桶列表、桶详情、对象读取）
- CES 只读权限（监控指标查询）
