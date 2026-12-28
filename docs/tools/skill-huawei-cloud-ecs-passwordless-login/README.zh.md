---
title: "Skill: ECS 免密登录"
date: 2026-12-28
tags: [智能运维（AIOps）, 批量运维]
excerpt: "通过 COC 为 ECS 配置临时免密 SSH 登录并自动清理密钥。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/computing/ecs/huawei-cloud-ecs-passwordless-login
linkText: 查看 Skill 源码
---

## 简介

**ECS 免密登录**结合华为云 IAM 统一身份认证与云运维中心 COC，为弹性云服务器配置临时免密 SSH 登录：自动完成 IAM 委托授权、SSH 密钥对生成、向单台或多台 ECS 批量下发 COC 脚本、连通性测试，并在约 60 秒后自动清理密钥。

- 临时免密 SSH 登录，杜绝静态密钥泄漏
- 支持单台或批量多台 ECS
- 自动安全清理本地与远端密钥

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-ecs-passwordless-login
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
给 web-01、web-02、web-03 批量配置临时免密登录并测下连通性。
```

```text
通过 COC 给 db-server-03 下发临时 SSH 密钥，用完自动清理。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | 最新版 |
| ssh-keygen (OpenSSH) | 最新版 |

## 权限说明

- 创建 IAM 委托权限
- COC 操作权限
- 目标 ECS 相关权限
