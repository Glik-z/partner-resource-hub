---
title: "Skill: 云账单明细与消费分析探针"
date: 2026-12-28
tags: [FinOps, 计费模式转换优化, 账单跟踪]
excerpt: "查询华为云账户余额、月度账单与费用分摊，一页看清云上财务。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/bss/billing/huawei-cloud-billing-scout
linkText: 查看 Skill 源码
---

## 简介

**云账单明细与消费分析探针**是华为云官方 BSS 计费核心查询技能，通过 hcloud 以只读方式生成一页纸的云上财务总览，帮助团队快速看清钱花在了哪里。

- 账户实时余额、欠费与本月花费
- 月度账单明细与按产品/服务费用分摊
- 代金券、储值卡、资源包余额
- 企业主账号与伙伴账务对账

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-billing-scout
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
我这个月华为云花了多少钱，主要花在哪些产品上？
```

```text
帮我查下账户还有多少余额，有没有欠费。
```

```text
对一下 11 月的账单，看看代金券和储值卡还剩多少。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | ≥ 7.2.2 |

## 权限说明

- BSS 计费只读 IAM 策略
