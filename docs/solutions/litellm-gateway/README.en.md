---
title: LiteLLM Unified AI Gateway
date: 2026-12-29
tags: [LiteLLM, Flexus X, API]
excerpt: Run LiteLLM on Flexus X to manage model requests, virtual keys and usage through one gateway.
---

> Source: Huawei Cloud Solution Implementations
> https://www.huaweicloud.com/intl/zh-cn/solution/implementations/litellm-unified-ai-management-gateway.html

## Solution Overview

This solution supports one-click deployment of LiteLLM on Huawei Cloud Flexus X instances to build a unified LLM API gateway. LiteLLM integrates 100+ LLM providers (OpenAI, Anthropic, Cohere, etc.) into a single OpenAI-compatible API, with built-in virtual key management, spend tracking, load balancing, and an admin dashboard.

**Target customers**: enterprises with multiple business lines collaborating, hybrid LLM solution providers, teams with multi-environment deployment needs.

**Application scenarios:**

- **Unified LLM management across business lines**: Use LiteLLM's virtual key mechanism to create independent keys for each team/project, set budget caps, and automatically track usage.
- **Flexible provider switching and cost optimization**: The LiteLLM router unifies providers, enabling configuration-only switching. Leverage cost-based routing and fallback mechanisms to reduce costs without changing code.
- **Multi-model compatibility for development and testing**: LiteLLM standardizes API calls across models, unifies input/output schemas, and supports mock testing endpoints and rapid model switching for full compatibility verification.

**Solution advantages:**

- **Unified API gateway**: Standardize access to 100+ LLM providers through an OpenAI-compatible endpoint, simplifying integration and reducing development overhead.
- **Enhanced security and cost control**: Virtual key management enables per-key budget caps and real-time usage tracking, improving financial oversight and access control.
- **High availability and scalability**: Multi-provider failover and load balancing distribute requests across available services, ensuring reliable performance and minimizing downtime.

## Architecture

### Standalone deployment (Estimated cost: 1 USD, deployment time: 5 minutes)

Rapidly deploy the LiteLLM gateway on a Flexus X instance. The architecture includes the following infrastructure and cloud services:

- **Flexus Cloud Server X Instance (FlexusX)**: Used to host the LiteLLM application platform.
- **Elastic IP (EIP)**: Provides public network access and inbound reachability.

![LiteLLM standalone deployment architecture](images/architecture-standalone.jpg)

### High-availability deployment (Estimated cost: 20 USD, deployment time: 10 minutes)

Deploy LiteLLM on CCE. The architecture includes the following infrastructure and cloud services:

- **Cloud Container Engine (CCE)**: Used to deploy the core LiteLLM gateway container cluster and highly available instance replicas.
- **Elastic Cloud Server (ECS)**: Serves as worker nodes of the CCE cluster, hosting container instances.
- **Elastic Load Balance (ELB)**: Automatically distributes external inference traffic, enhancing external service capability and application fault tolerance.
- **NAT Gateway**: Allows instances in private subnets and container subnets to securely initiate outbound Internet connections to request upstream LLM APIs.
- **Elastic IP (EIP)**: Provides public network access and inbound reachability.
- **Distributed Cache Service (DCS) Redis**: Used for global rate limiting and routing cache state synchronization across multiple replicas.
- **RDS for PostgreSQL**: Used to persistently store LiteLLM user API keys, organization permissions, and routing metadata.

![LiteLLM high-availability deployment architecture](images/architecture-ha.jpg)

## Getting Started

1. Log in to the Huawei Cloud console, go to the solution details page, and select the "Standalone" or "High-availability" tab.
2. Click "Deploy Now", set the password/confirm parameters as prompted, confirm the cost, and deploy with one click.
3. After deployment, access the LiteLLM admin dashboard via the EIP, configure upstream LLM providers and virtual keys, and start using the gateway.

Solution details and deployment guide: https://www.huaweicloud.com/intl/zh-cn/solution/implementations/litellm-unified-ai-management-gateway.html
