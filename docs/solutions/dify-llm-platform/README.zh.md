---
title: 快速搭建 Dify-LLM 应用开发平台
date: 2026-12-29
tags: [Dify, LLM, AI]
excerpt: 比较 Dify 的社区版、高可用和知识库部署架构，搭建企业问答应用。
---

> 方案来源：华为云解决方案实践
> https://www.huaweicloud.com/intl/zh-cn/solution/implementations/building-a-dify-llm-application-development-platform.html

## 解决方案介绍

Dify 是一款开源的大语言模型（LLM）应用开发平台，让开发者乃至非技术用户无需编程即可快速搭建生产级生成式 AI 应用。基于 Dify 可构建智能问答助手，无缝连接企业知识库，用自然语言即时获取答案，大幅提升知识检索与利用效率。

针对本地私有化部署维护成本高、可靠性不足的痛点，华为云提供社区单机版、知识库搜索增强版、CCE 容器高可用版三种一键部署形态，支持从快速验证到大规模生产环境的平滑演进，有效降低运维负担、提升系统可靠性与弹性扩展能力，助力企业高效构建 AI 应用。

**适用客户**：需要加速 AI 产品开发的初创团队、构建智能知识库的企业、AI 自动化处理重复性工作的团队。

**应用场景：**

- **打造企业的“知识百事通”**：上传产品手册、内部制度等到 Dify 构建知识库，员工提问，AI 立刻从海量资料中找出答案，不用再翻找文件。
- **让 AI 协作完成复杂任务**：Dify 工作流编排拆解任务，例如让 AI 写海报文案，再自动调用绘画 AI 生成配图，全程自动化，一个人就能搞定一个创意团队的活儿。
- **成为“爆款文案”生成工厂**：为小红书、公众号等平台批量生成风格统一的文案。设定好产品卖点和模板，一键生成几十条不同角度的文案，并自动推送到企业微信，极大提升内容产出效率。
- **连接业务系统的智能助理**：让 AI 直接“动手”操作您的企业软件。比如销售对 AI 说“查一下客户 X 的订单状态”，AI 就能自动登录系统查询并反馈结果，将 AI 推理直接服务于业务流程。

**方案优势：**

- **提供专业级检索加速**：深度集成了专业的云搜索服务 CSS，为 Dify 的知识库提供了强大的语义搜索能力，让处理百万级文档的问答应用、检索精度和速度都得到显著提升。
- **“生产级”的完整配套云服务**：直接集成了云数据库 RDS、对象存储 OBS、分布式缓存 DCS 等企业级服务，提供了一站式的稳固后端支撑，所有数据都在您的私有网络中闭环处理，满足金融、医疗等行业的严格合规要求。
- **从“能用”到“好用”的平滑演进**：基于华为云多样化的产品组合，提供三种部署形态，从日活几十人的内部试用，平滑升级到支撑数万并发的大规模生产环境，无需担心早期选型限制业务发展。

## 架构描述

### 社区单机版部署（预估费用：5 USD，部署时长：10 分钟）

基于 Flexus 云服务器 X 实例搭建 Dify-LLM 应用开发平台，架构包括：

- **Flexus 云服务器 X 实例**：用于搭建 Dify-LLM 应用开发平台。
- **弹性公网 IP EIP**：使用户可通过公网访问 Dify 应用平台。

![Dify 社区单机版部署架构图](images/architecture-community.jpg)

### 知识库搜索增强版部署（预估费用：5 USD，部署时长：20 分钟）

基于 Flexus 云服务器 X 实例搭建，架构包括：

- **Flexus 云服务器 X 实例**：用于搭建 Dify-LLM 应用开发平台、部署 Embedding 和 Reranker 模型服务。
- **弹性公网 IP EIP**：使用户可通过公网访问 Dify 应用平台。
- **云搜索服务 CSS Elasticsearch 集群**：提供在线分布式搜索及语义搜索等功能。

![Dify 知识库搜索增强版部署架构图](images/architecture-knowledge-base.jpg)

### 高可用版部署（预估费用：10 USD，部署时长：30 分钟）

基于 Flexus 云服务器 X 实例和云容器引擎 CCE 搭建，架构包括：

- **云容器引擎 CCE Turbo 集群**：用于部署 Dify-LLM 应用开发平台容器集群。
- **Flexus 云服务器 X 实例**：用于 CCE 容器集群的工作节点，承载容器实例，以及部署 Embedding 和 Reranker 模型。
- **弹性公网 IP EIP**：提供访问公网和被公网访问能力。
- **弹性负载均衡 ELB**：将访问流量自动分发到不同后端服务。
- **NAT 网关**：配置 SNAT 规则，提供公网 NAT 网关和私网 NAT 网关服务。
- **对象存储服务 OBS**：用于将 Dify 的知识库挂载在对象存储服务 OBS 桶上。
- **分布式缓存服务 Redis®* 版**：用于全局限流及多副本间的路由缓存状态同步。
- **云数据库 RDS for PostgreSQL**：用于保存应用配置、向量嵌入/检索结果、临时会话等数据。
- **云搜索服务 CSS Elasticsearch 集群**：提供在线分布式搜索及语义搜索等功能。

![Dify 高可用版部署架构图](images/architecture-ha.jpg)

## 开始使用

1. 登录华为云控制台，进入方案详情页，选择「社区单机版部署」「知识库搜索增强版」或「高可用版部署」页签。
2. 点击对应页签下的「开始部署」，按提示完成参数配置并确认费用。
3. 部署完成后，通过 EIP 访问 Dify 控制台，配置模型供应商后即可开始搭建应用与知识库。

方案详情与部署指南：https://www.huaweicloud.com/intl/zh-cn/solution/implementations/building-a-dify-llm-application-development-platform.html

## Kubernetes 部署前的必填参数

从 [Terraform 附件](./files/terraform.zip) 中选用所在区域的单个 `-k8s-` 模板。本版本已将固定值改为六个必填敏感参数。请通过部署系统分别传入不同的值。

`dify_app_secret`, `dify_plugin_inner_key`, `dify_plugin_daemon_key`, `dify_opensearch_password`, `searxng_signing_key`, `dify_sandbox_key`

沙箱和调用端共用 `dify_sandbox_key`。升级已有环境时请沿用原有值。请限制 Terraform 状态文件和 Kubernetes 配置（包括 ConfigMap）的访问权限，不要将凭据提交到仓库。
