---
title: "Skill: 弹性公网 IP 闲置检测与费用优化"
date: 2026-12-28
tags: [FinOps, 闲置资源排查]
excerpt: "扫描全 Region 闲置未绑定的弹性公网 IP，估算浪费并优化费用。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/network/eip/huawei-cloud-eip-cost-optimizer
linkText: 查看 Skill 源码
---

## 简介

**弹性公网 IP 闲置检测与费用优化**基于 hcloud CLI 深度扫描全 Region 的 EIP 绑定状态与流量使用，识别处于未绑定任何云实例但仍在计费的空跑 EIP，并生成费用优化报告。

- 跨 Region 查询 EIP 及其状态
- 识别闲置/未绑定 EIP 并统计闲置时长与累计费用
- 生成文本 / HTML / JSON 成本分析报告
- 支持闲置监控与 webhook/邮件告警
- 维护操作审计日志

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-eip-cost-optimizer
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
帮我扫一下所有 Region 里没绑定的闲置 EIP，估算下浪费了多少钱。
```

```text
生成一份 cn-north-4 区域的 EIP 成本分析报告。
```

```text
把闲置超过 14 天的 EIP 每天发告警到 ops@example.com。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | ≥ 7.0 |
| jq | 最新版 |
| bc | 最新版 |
| curl | 最新版 |

## 权限说明

- EIP / VPC 只读权限（查询 EIP 与绑定关系）
