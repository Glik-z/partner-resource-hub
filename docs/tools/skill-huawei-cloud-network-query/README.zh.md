---
title: "Skill: 安全组规则查询"
date: 2026-12-28
tags: [网络, 连通性与网络排障, 安全组与ACL治理]
excerpt: "只读查询安全组规则、开放端口及 VPC/ELB/NAT/VPN/DNS 配置。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/network/ops/huawei-cloud-network-query
linkText: 查看 Skill 源码
---

## 简介

**安全组规则查询**面向华为云网络资源（VPC/EIP/ELB/NAT/VPN/DNS）提供全量只读检索，可快速拉取安全组入/出方向规则，检索暴露在 0.0.0.0/0 的开放端口及未挂载实例的孤立安全组，并查询网络拓扑、负载均衡、NAT、VPN 与 DNS 配置。

- 安全组规则与开放端口排查
- VPC/子网/路由/防火墙
- ELB/NAT/VPN/DNS 查询

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-network-query
```

安装后运行 Skill 自带的环境检查脚本（`scripts/check_env.sh`）自动完成依赖安装与凭据校验；凭据通过环境变量 `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK` 配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
列出所有对 0.0.0.0/0 开放了 22 端口的安全组。
```

```text
帮我找出没绑定任何实例的孤立安全组。
```

```text
看下 vpc-prod 这个 VPC 下的子网和路由表。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | ≥ 3.6 |
| 华为云 Python SDK | 最新版 |

## 权限说明

- VPC / 安全组只读权限
- EIP / ELB / NAT / VPN / DNS 只读权限
