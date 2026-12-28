---
title: "Skill: 云账单智能映射与选型适配"
date: 2026-12-28
tags: [迁移, 迁移评估与规划]
excerpt: "将 AWS/Azure 账单映射为华为云选型并导出迁移清单。"
link: https://github.com/huaweicloud-samples/migration-to-huawei-cloud/tree/main/skills/migration-to-huawei-billing-mapper
linkText: 查看 Skill 源码
---

## 简介

**云账单智能映射与选型适配**支持上传其他云厂商（AWS、Azure）的账单明细或资源清单，通过算法自动解析实例规格、磁盘类型与网络配置，按类别智能对标映射到华为云最具性价比的对应机型与代际产品，并导出可交付的迁移清单。

- 解析 AWS/Azure 账单或资源清单为结构化数据
- 按类别进行产品匹配与规格推荐
- 校验区域可用性并给出替代方案
- 导出迁移清单 Excel

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud-samples/migration-to-huawei-cloud --skill migration-to-huawei-billing-mapper
```

本 Skill 主要在本地运行，不强制依赖华为云凭据；如安装并配置了 hcloud，可用于校验目标规格的区域可用性。

## 示例提示词

```text
这是我们上个月的 AWS 账单，帮我评估下对应华为云哪些机型，并整理成迁移清单。
```

```text
分析这份 Azure 资源清单，推荐对应的华为云规格。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | 3 |
| markitdown | 最新版 |
| uv | 最新版 |
| pandas、openpyxl | 最新版 |
| aspose-cells-python | 最新版 |
| hcloud (KooCLI) | 最新版 |

## 权限说明

- 无需 Huawei Cloud 凭据（本地运行）
- 可选：hcloud 只读权限（区域可用性校验）
