---
title: "Skill: 华为云 Terraform 模板生成"
date: 2026-12-28
tags: [智能运维（AIOps）, 批量运维]
excerpt: "根据自然语言生成合规的华为云 Terraform 模板并校验部署。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/devtools/terraform/huawei-cloud-terraform-generator
linkText: 查看 Skill 源码
---

## 简介

**华为云 Terraform 模板生成**根据自然语言架构描述一键生成标准合规的华为云 Terraform (IaC) 模板，涵盖 VPC、安全组、ECS、RDS、ELB、OBS 等全线资源，变量与参数分离，并支持 `terraform plan` 校验与经用户确认后的 `terraform apply` 部署。

- 自然语言转 Terraform 配置
- 覆盖网络/计算/数据库/负载均衡/存储等资源
- 语法校验、Plan 修复与确认后部署

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-terraform-generator
```

通过环境变量 `HW_ACCESS_KEY` / `HW_SECRET_KEY`（临时凭据另加 `HW_SECURITY_TOKEN`）为 Terraform Provider 配置凭据。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
生成一套华为云 Terraform 配置：在 cn-north-4 建一个 RDS MySQL 8.0 实例（rds-order-01）和一台 ELB。
```

```text
用 Terraform 建一套测试环境：cn-north-4 下 1 个 VPC、2 台 8核16G ECS、1 个 RDS MySQL 8.0，生成后跑 terraform plan 校验。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Terraform | ≥ 1.x |
| 华为云 Terraform Provider | 最新版 |

## 权限说明

- VPC、ECS、RDS、ELB、OBS 等目标资源创建权限
