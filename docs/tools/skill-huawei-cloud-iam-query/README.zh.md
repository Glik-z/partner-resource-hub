---
title: "Skill: IAM 查询（用户、凭证与权限策略）"
date: 2026-12-28
tags: [安全合规, 身份权限与ak/sk治理]
excerpt: "只读查询 IAM 用户、组、策略、AK/SK 与 MFA 状态。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/security/iam/huawei-cloud-iam-query
linkText: 查看 Skill 源码
---

## 简介

**IAM 查询（用户、凭证与权限策略）** 以只读方式查询华为云 IAM 统一身份认证资源，覆盖用户、用户组、策略、委托、AK/SK、MFA 设备、登录/密码/ACL 策略、安全合规与账户配额。

- 用户、用户组与策略查询
- AK/SK、MFA、密码策略状态
- 委托与权限关系、安全合规检查

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-iam-query
```

安装后运行 Skill 自带的环境检查脚本（`scripts/check_env.sh`）自动完成依赖安装与凭据校验；凭据通过环境变量 `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK` 配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
列出所有 90 天没轮换过的 AK/SK。
```

```text
查一下用户 zhangsan 挂了哪些权限策略。
```

```text
看下当前账号里哪些用户没开 MFA。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | ≥ 3.6 |
| 华为云 Python SDK | 最新版 |

## 权限说明

- IAM 只读权限（用户/用户组/策略/委托/AK/SK/MFA）
