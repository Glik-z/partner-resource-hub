---
title: "Skill: HSS 主机安全审查检索"
date: 2026-12-28
tags: [安全合规, 主机安全与漏洞]
excerpt: "只读检索 HSS 主机防护、漏洞、基线与异常登录状态。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/security/hss/huawei-cloud-hss-query
linkText: 查看 Skill 源码
---

## 简介

**HSS 主机安全审查检索**对接华为云企业主机安全 HSS，以只读方式检索主机防护状态、高危漏洞、基线合规扣分项、勒索防护状态及异常登录事件，提供安全风险态势视图。

- 主机防护与在线状态
- 主机与漏洞风险清单（CVE/系统/应用）
- 基线合规与勒索防护状态
- 异常登录事件检索

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-hss-query
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
看下 web-server-01 的 HSS 防护状态是不是正常。
```

```text
列出 cn-north-4 区域所有主机的高危漏洞。
```

```text
查一下 prod-web-01 最近的异常登录事件。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | 最新版 |

## 权限说明

- HSS 只读权限（查询主机、漏洞、基线、事件）
- HSS 写权限（仅处置告警时）
