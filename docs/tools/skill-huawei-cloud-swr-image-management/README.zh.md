---
title: "Skill: SWR 镜像管理"
date: 2026-12-28
tags: [迁移, 容器与镜像迁移]
excerpt: "管理 SWR 组织、仓库、镜像版本与拉取推送凭据。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/container/swr/huawei-cloud-swr-image-management
linkText: 查看 Skill 源码
---

## 简介

**SWR 镜像管理**支持华为云容器镜像服务 SWR 组织与仓库的全生命周期管理，包括组织创建、镜像拉取/推送认证授权、镜像版本清单查询、漏洞扫描结果评估与镜像标签清理维护。

- 组织（命名空间）与仓库管理
- 镜像版本/标签管理
- 获取 docker login 凭据、配额查询

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-swr-image-management
```

本 Skill 通过 hcloud（KooCLI）访问华为云，请先完成 CLI 凭据配置（`hcloud configure`），并确保 `hcloud configure list` 能查到有效配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
给我的项目建一个 SWR 组织，名字叫 team-alpha。
```

```text
获取 swr.cn-north-4.myhuaweicloud.com 的临时 docker login 凭据。
```

```text
看下 team-alpha/nginx 这个镜像有哪些版本，把旧的标签清掉。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| hcloud (KooCLI) | ≥ 7.2.2 |

## 权限说明

- SWR 组织/仓库/镜像相关读写权限（按操作）
