---
title: LiteLLM 统一的 AI 网关
date: 2026-12-29
tags: [LiteLLM, Flexus X, API]
excerpt: 在 Flexus X 上部署 LiteLLM，统一模型调用、虚拟密钥管理和用量跟踪。
---

> 方案来源：华为云解决方案实践
> https://www.huaweicloud.com/intl/zh-cn/solution/implementations/litellm-unified-ai-management-gateway.html

## 解决方案介绍

该解决方案支持在华为云 Flexus X 实例上一键部署 LiteLLM，打造统一的 LLM API 网关。LiteLLM 将 100 多个 LLM 提供商（OpenAI、Anthropic、Cohere 等）整合到一个与 OpenAI 兼容的单一 API 中，并内置虚拟密钥管理、消费跟踪、负载均衡和管理后台等功能。

**适用客户**：多业务线协同的企业、混合大模型方案商、多环境部署需求的团队。

**应用场景：**

- **面向多业务线的统一 LLM 管理**：通过 LiteLLM 的虚拟密钥机制为每个团队/项目创建独立的密钥，设置预算上限，并自动跟踪使用情况。
- **多运营商灵活切换和成本优化**：LiteLLM 路由器统一了提供商，实现了仅配置切换，利用基于成本的路由和回退机制来降低成本，而无需更改代码。
- **开发和测试的多模型兼容性**：LiteLLM 规范了跨模型的 API 调用，统一了输入/输出模式，支持模拟测试端点和快速模型切换，以实现完全兼容性验证。

**方案优势：**

- **统一 API 网关**：通过与 OpenAI 兼容的端点，标准化对 100 多个 LLM 提供商的访问，简化集成并降低开发开销。
- **增强安全性和成本控制**：虚拟密钥管理可实现每把密钥的预算上限和实时使用情况的跟踪，从而改善财务监督和访问控制。
- **高可用性和可扩展性**：多提供商故障转移和负载均衡通过将请求分配到可用服务中，确保可靠的性能并最大限度地减少停机时间。

## 架构描述

### 单机版部署（预估费用：1 USD，部署时长：5 分钟）

基于 Flexus 云服务器 X 实例快速部署 LiteLLM 网关，架构包括以下基础设施和云服务：

- **Flexus 云服务器 X 实例（FlexusX）**：用于搭建 LiteLLM 应用平台。
- **弹性公网 IP EIP**：提供访问公网和被公网访问能力。

![LiteLLM 单机版部署架构图](images/architecture-standalone.jpg)

### 高可用版部署（预估费用：20 USD，部署时长：10 分钟）

基于 CCE 部署 LiteLLM，架构包括以下基础设施和云服务：

- **云容器引擎 CCE**：用于部署核心 LiteLLM 网关容器集群和高可用性实例副本。
- **弹性云服务器 ECS**：作为 CCE 容器集群的工作节点，用于托管容器实例。
- **弹性负载均衡 ELB**：自动分配外部推理流量，增强外部服务能力和应用程序容错能力。
- **NAT 网关**：允许私有子网和容器子网中的实例安全地发起出站 Internet 连接，以请求上游 LLM API。
- **弹性公网 IP（EIP）**：提供访问公共网络和被公共网络访问的功能。
- **分布式缓存服务 DCS Redis**：用于跨多个副本进行全局速率限制和路由缓存状态同步。
- **RDS for PostgreSQL**：用于持久存储 LiteLLM 用户 API 密钥、组织权限和路由元数据。

![LiteLLM 高可用版部署架构图](images/architecture-ha.jpg)

## 开始使用

1. 登录华为云控制台，进入方案详情页，选择「单机版部署」或「高可用版部署」页签。
2. 点击「开始部署」，按提示设置密码/确认参数，确认费用后一键部署。
3. 部署完成后，通过 EIP 访问 LiteLLM 管理后台，配置上游 LLM 提供商与虚拟密钥即可使用。

方案详情与部署指南：https://www.huaweicloud.com/intl/zh-cn/solution/implementations/litellm-unified-ai-management-gateway.html
