---
title: "Skill: 云产品官网目录价查询"
date: 2026-12-28
tags: [迁移, 迁移评估与规划, FinOps, 计费模式转换优化]
excerpt: "实时查询华为云各产品按需、包月与包年目录价。"
link: https://github.com/huaweicloud-samples/migration-to-huawei-cloud/tree/main/skills/query-huawei-cloud-prices
linkText: 查看 Skill 源码
---

## 简介

**云产品官网目录价查询**实时对接华为云国际站/中国站计算器，查询各服务的按需、包月、包年价格与规格信息，支持按产品、区域与 resourceSpecCode 精确过滤，多规格横向对比。

- 查询实时产品目录价（按需/月/年）
- 按区域与规格编码过滤
- 输出规格说明与阶梯价格

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud-samples/migration-to-huawei-cloud --skill query-huawei-cloud-prices
```

本 Skill 仅查询华为云公开计算器价格，无需 Huawei Cloud 凭据；需可访问华为云国际站/中国站计算器。

## 示例提示词

```text
对比下 cn-north-4 区域 c6.large.2 和 s6.large.2 的按需、月度和年度价格。
```

```text
查下 RDS MySQL 8.0 通用型 2U4G 在 cn-north-4 的价格。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | 3 |

## 权限说明

- 无需 Huawei Cloud 凭据（查询公开目录价）
