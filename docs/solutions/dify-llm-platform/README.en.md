---
title: Quickly Building a Dify-LLM Application Development Platform
date: 2026-12-29
tags: [Dify, LLM, AI]
excerpt: Compare community, high-availability and knowledge base architectures for a Dify question answering application.
---

> Source: Huawei Cloud Solution Implementations
> https://www.huaweicloud.com/intl/zh-cn/solution/implementations/building-a-dify-llm-application-development-platform.html

## Solution Overview

Dify is an open-source large language model (LLM) application development platform that enables developers and even non-technical users to quickly build production-grade generative AI applications without programming. With Dify, you can build intelligent Q&A assistants that seamlessly connect to enterprise knowledge bases and instantly retrieve answers using natural language, greatly improving knowledge search and utilization efficiency.

To address the pain points of high maintenance costs and insufficient reliability in local private deployments, Huawei Cloud provides three one-click deployment forms — community standalone, knowledge base search-enhanced, and CCE container high-availability — supporting smooth evolution from rapid validation to large-scale production environments. This effectively reduces operations overhead and improves system reliability and elastic scalability, helping enterprises build AI applications efficiently.

**Target customers**: startups that need to accelerate AI product development, enterprises building intelligent knowledge bases, teams automating repetitive work with AI.

**Application scenarios:**

- **Build the enterprise "know-it-all"**: Upload product manuals and internal policies to Dify to build a knowledge base. When employees ask questions, AI instantly finds answers from massive documents — no more digging through files.
- **Let AI collaborate on complex tasks**: Dify workflow orchestration breaks down tasks. For example, have AI write poster copy, then automatically call a painting AI to generate illustrations — fully automated, one person can do the work of an entire creative team.
- **Become a "viral copy" generation factory**: Batch-generate stylistically consistent copy for platforms like Xiaohongshu and WeChat Official Accounts. Set product selling points and templates, generate dozens of copies from different angles with one click, and automatically push them to WeCom, greatly boosting content output efficiency.
- **Intelligent assistant connected to business systems**: Let AI directly "operate" your enterprise software. For example, a salesperson tells AI "check the order status of customer X", and AI automatically logs into the system, queries, and reports back — putting AI reasoning directly into business processes.

**Solution advantages:**

- **Professional-grade retrieval acceleration**: Deeply integrated with the professional Cloud Search Service (CSS), providing powerful semantic search for Dify's knowledge base, significantly improving retrieval accuracy and speed for Q&A applications processing millions of documents.
- **"Production-grade" full suite of cloud services**: Directly integrates enterprise-grade services such as RDS cloud databases, OBS object storage, and DCS distributed cache, providing one-stop solid backend support. All data is processed within your private network, meeting strict compliance requirements of finance, healthcare, and other industries.
- **Smooth evolution from "usable" to "great"**: Based on Huawei Cloud's diverse product portfolio, three deployment forms support smooth upgrade from internal trials with dozens of daily active users to large-scale production supporting tens of thousands of concurrent users — no worry about early choices limiting business development.

## Architecture

### Community standalone deployment (Estimated cost: 5 USD, deployment time: 10 minutes)

Build the Dify-LLM application development platform on a Flexus X instance. The architecture includes:

- **Flexus Cloud Server X Instance**: Used to host the Dify-LLM application development platform.
- **Elastic IP (EIP)**: Enables users to access the Dify application platform via the public network.

![Dify community standalone deployment architecture](images/architecture-community.jpg)

### Knowledge base search-enhanced deployment (Estimated cost: 5 USD, deployment time: 20 minutes)

Built on a Flexus X instance. The architecture includes:

- **Flexus Cloud Server X Instance**: Used to host the Dify-LLM application development platform and deploy Embedding and Reranker model services.
- **Elastic IP (EIP)**: Enables users to access the Dify application platform via the public network.
- **Cloud Search Service (CSS) Elasticsearch cluster**: Provides online distributed search and semantic search capabilities.

![Dify knowledge base search-enhanced deployment architecture](images/architecture-knowledge-base.jpg)

### High-availability deployment (Estimated cost: 10 USD, deployment time: 30 minutes)

Built on a Flexus X instance and Cloud Container Engine (CCE). The architecture includes:

- **Cloud Container Engine (CCE) Turbo cluster**: Used to deploy the Dify-LLM application development platform container cluster.
- **Flexus Cloud Server X Instance**: Serves as worker nodes of the CCE cluster, hosting container instances and deploying Embedding and Reranker models.
- **Elastic IP (EIP)**: Provides public network access and inbound reachability.
- **Elastic Load Balance (ELB)**: Automatically distributes access traffic to different backend services.
- **NAT Gateway**: Configure SNAT rules to provide public and private NAT gateway services.
- **Object Storage Service (OBS)**: Used to mount Dify's knowledge base on an OBS bucket.
- **Distributed Cache Service Redis®***: Used for global rate limiting and routing cache state synchronization across multiple replicas.
- **Cloud Database RDS for PostgreSQL**: Used to store application configurations, vector embeddings/retrieval results, temporary sessions, and other data.
- **Cloud Search Service (CSS) Elasticsearch cluster**: Provides online distributed search and semantic search capabilities.

![Dify high-availability deployment architecture](images/architecture-ha.jpg)

## Getting Started

1. Log in to the Huawei Cloud console, go to the solution details page, and select the "Community standalone", "Knowledge base search-enhanced", or "High-availability" tab.
2. Click "Deploy Now" under the corresponding tab, complete parameter configuration as prompted, and confirm the cost.
3. After deployment, access the Dify console via the EIP, configure model providers, and start building applications and knowledge bases.

Solution details and deployment guide: https://www.huaweicloud.com/intl/zh-cn/solution/implementations/building-a-dify-llm-application-development-platform.html

## Required inputs for Kubernetes deployments

Choose the single `-k8s-` template for your region in [the Terraform archive](./files/terraform.zip). This copy replaces shared defaults with six required sensitive inputs. Supply a distinct value for each through your deployment system.

`dify_app_secret`, `dify_plugin_inner_key`, `dify_plugin_daemon_key`, `dify_opensearch_password`, `searxng_signing_key`, `dify_sandbox_key`

The sandbox and its client share `dify_sandbox_key`. For an existing deployment, retain the current values during upgrades. Protect Terraform state and Kubernetes configuration, including ConfigMaps. Keep credentials out of version control.
