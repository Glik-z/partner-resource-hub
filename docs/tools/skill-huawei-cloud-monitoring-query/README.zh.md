---
title: "Skill: CES 云监控通用查询"
date: 2026-12-28
tags: [智能运维（AIOps）, 监控与异常检测]
excerpt: "只读查询 CES 告警规则、历史、模板、仪表盘与企业项目。"
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/monitoring/ops/huawei-cloud-monitoring-query
linkText: 查看 Skill 源码
---

## 简介

**CES 云监控通用查询**对接华为云 CES 云监控与 EPS 企业项目，以只读方式查询告警规则、历史告警、告警模板、监控仪表盘、静默通知规则及企业项目信息，提供统一监控视图。

- 告警规则、历史与模板查询
- 仪表盘与通知屏蔽规则
- 企业项目（EPS）信息查询（管理面，不含原始指标点）

## 安装

需要 Node.js ≥ 18 以运行 `npx skills`。使用 npx 安装本 Skill：

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-monitoring-query
```

安装后运行 Skill 自带的环境检查脚本（`scripts/check_env.sh`）自动完成依赖安装与凭据校验；凭据通过环境变量 `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK` 配置。请勿在对话中直接粘贴 AK/SK。

## 示例提示词

```text
列出当前正在告警的规则。
```

```text
查下过去 24 小时的告警历史。
```

```text
看下我账号下有哪些企业项目，各自的配额是多少。
```

## 依赖

| 依赖 | 版本 |
| --- | --- |
| Python | ≥ 3.6 |
| 华为云 Python SDK | 最新版 |

## 权限说明

- CES 只读权限（告警规则/历史/模板/仪表盘）
- EPS 企业项目只读权限
