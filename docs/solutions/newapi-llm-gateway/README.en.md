---
title: Quickly Building a New API LLM Gateway
date: 2026-12-29
tags: [New API, Ollama, LLM]
excerpt: Connect local and cloud models through New API and manage channels, permissions and quotas in one place.
---

> Source: Huawei Cloud Solution Implementations
> https://www.huaweicloud.com/intl/zh-cn/solution/implementations/building-a-newapi-llm-gateway.html
>
> Date compiled: 2026-12-28
>
> Cost disclaimer: "Estimated cost" is calculated for running the default specifications for 1 hour and does not constitute final pricing. Actual costs are subject to the settlement bill.

## Solution Overview

New API is an open-source large model API aggregation and distribution platform that unifies Ollama local models and various cloud models into a single backend. With New API, developers no longer need to integrate multiple model sources separately — they can call and orchestrate different large models in a unified, standardized OpenAI-compatible way, while centrally managing channel configuration, quotas and access control, and call log tracking.

To address the pain points of complex private deployments and scattered multi-channel management, Huawei Cloud provides two one-click deployment forms for New API — community standalone and CCE container high-availability — suitable for scenarios ranging from personal development and testing to team production environments. This significantly reduces the cost of multi-model integration and operations, helping enterprises efficiently build unified large model access and distribution capabilities.

**Target customers**: private deployment enterprises, AI capability integrators, standardized API consumers.

**Application scenarios:**

- **Build an AI capability platform**: Centrally manage various AI models (e.g., text, image) so users don't switch between multiple platforms. Tasks are assigned automatically and model consumption is clearly recorded.
- **"Connect" local AI models to the network**: Securely "connect" powerful models running on your own machine (e.g., Ollama) through the gateway, enabling compute sharing so team members get dedicated AI support anytime, anywhere.
- **Intelligent scheduling**: When an application needs to access multiple large models simultaneously, it can automatically select the right model based on cost or speed, keeping the application stable and economical.
- **Build AI products like building blocks**: Combined with low-code platforms like Dify, quickly build AI application prototypes with unified interfaces and multi-model support, such as intelligent customer service or knowledge base Q&A bots.

**Solution advantages:**

- **Automatic AI model selection**: Set rules (e.g., cost-first, speed-first) and the gateway automatically selects the right model for each request, seamlessly switching to a backup model when one is unstable — keeping applications stable at all times.
- **Zero-cost model switching**: Compatible with Midjourney Proxy, Suno, Rerank, and other interfaces, enabling text, image, and retrieval-augmented capabilities within one gateway to build richer multimodal AI applications. It "translates" AI interfaces from different vendors into one common language (OpenAI format), so users can switch or add new AI model vendors at any time without modifying core code.
- **Built-in commercial "cashier"**: Converts heterogeneous large model interfaces into the standard OpenAI format, allowing enterprises to seamlessly switch or call models from different vendors, greatly reducing integration complexity. Built-in user, quota, and billing systems let you set permissions and usage for different users, and even connect payment systems — quickly forming a "from usage to payment" commercial closed loop for enterprise AI capabilities.

## Architecture

### Community standalone deployment (Estimated cost: 5 USD, deployment time: 10 minutes)

Deploy the New API LLM gateway service on a Flexus X instance. The architecture includes:

- **Flexus Cloud Server X Instance**: Used to host the New API LLM gateway.
- **Elastic IP (EIP)**: Provides public network access and inbound reachability.

![New API community standalone deployment architecture](images/architecture-standalone.jpg)

### High-availability deployment (Estimated cost: 10 USD, deployment time: 30 minutes)

![New API high-availability architecture](./images/high-availability.png)

Deployed on a CCE Turbo cluster. The architecture includes:

- **Cloud Container Engine (CCE) Turbo cluster**: Used to deploy the New API LLM gateway service container cluster.
- **Flexus Cloud Server X Instance**: Serves as worker nodes of the CCE cluster, hosting container instances.
- **Elastic IP (EIP)**: Provides public network access and inbound reachability.
- **Elastic Load Balance (ELB)**: Automatically distributes access traffic to different backend services, extending the application's external service capability with strong fault tolerance.
- **NAT Gateway**: Allows instances in private and container subnets to securely initiate outbound Internet connections to request upstream APIs.
- **Distributed Cache Service Redis®***: Used for global rate limiting and routing cache state synchronization across multiple replicas.
- **Cloud Database RDS for MySQL**: Used to persistently store New API user API keys, organization permissions, and routing metadata.

The text diagram below shows the architecture (the official image is unavailable for download due to CDN anti-hotlinking).

```
                     Public access
                           │
                           ▼
                  ┌─────────────────┐
                  │   Elastic IP    │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │  Elastic Load    │
                  │  Balancer (ELB)  │
                  └────────┬────────┘
                           │
                           ▼
        ┌──────────────────────────────────────┐
        │      Cloud Container Engine          │
        │        CCE Turbo cluster             │
        │   ┌──────────────────────────────┐   │
        │   │  New API gateway (replicas)   │   │
        │   │  Unified API / channels /     │   │
        │   │  billing                      │   │
        │   └──────────────────────────────┘   │
        │    (worker nodes: Flexus X instances) │
        └──────┬───────────────┬───────────────┘
               │               │
               ▼               ▼
     ┌──────────────┐   ┌──────────────────┐
     │ NAT Gateway  │   │ Distributed Cache │
     │ (SNAT out)   │   │ Redis®*           │
     └──────┬───────┘   │ (rate limit /     │
            │           │  route cache sync)│
            ▼           └──────────────────┘
     Upstream LLM APIs (OpenAI / Claude / Gemini, etc.)

     ┌────────────────────────────────────────┐
     │  Cloud Database RDS for MySQL          │
     │  (user API keys / org permissions /    │
     │   routing metadata)                    │
     └────────────────────────────────────────┘
```

## Getting Started

1. Log in to the Huawei Cloud console, go to the solution details page, and select the "Community standalone" or "High-availability" tab.
2. Click "Deploy Now" under the corresponding tab, complete parameter configuration as prompted, and confirm the cost.
3. After deployment, access the New API admin dashboard via the EIP, configure channels (upstream models) and tokens, and start using the gateway.

Solution details and deployment guide: https://www.huaweicloud.com/intl/zh-cn/solution/implementations/building-a-newapi-llm-gateway.html
