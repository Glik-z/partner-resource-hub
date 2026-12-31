---
title: Solution Implementations — Customer Cases
date: 2026-12-29
tags: [Dify, New API, AI]
excerpt: Two deployments show how a marketing provider and a semiconductor company manage model access, quotas and availability.
---

## Case 1: A Marketing Digitalization Service Provider — Highly Available Dify Application Platform and NewAPI Model Gateway, Building an Ascend-Based Private AI Marketing Foundation

### Customer Profile

A pioneering marketing digitalization service provider in China. Based on a "trinity" customer success system, it provides enterprises with integrated, efficient one-stop marketing services, helping brands empower themselves and achieve sustainable marketing growth in the digital era.

### Business Challenges

- **High peak concurrency pressure**: The HC conference AI Q&A peaked at 500 QPS with 30,000 daily visitors. Peak traffic was concentrated, and a single inference instance could easily time out and break, posing online failure risks and affecting the attendee experience.
- **Lack of high availability**: The conference was a key brand scenario with high SLA requirements. The request path had no circuit breaker or failover mechanism — any anomaly could paralyze Q&A and damage the conference brand image.
- **Complex compute governance**: Simultaneously connecting to MaaS and Ascend 910B without a unified gateway for routing, rate limiting, and authentication meant scattered calling rules, cumbersome operations, and slow troubleshooting.

### Solution

Leveraging Huawei Cloud Solution Implementations, the customer deployed a highly available Dify application platform and NewAPI model gateway on CCE, combined with Ascend training/inference compute. Large model capabilities were embedded into intelligent marketing, AI customer service, and marketing knowledge base scenarios, building a unified-access, highly available, observable private model platform to accelerate the AI transformation of marketing technology business.

**Architecture diagram:**

![Case 1: Dify + NewAPI high-availability architecture](images/case1-dify-newapi-ha.png)

**Architecture (text version):**

```
User question
   │
   ▼
┌─────────────────────────────────────┐
│  Cloud highly available CCE cluster  │
│  ┌──────────────┐  ┌─────────────┐  │
│  │ Dify workflow │◄─┤ External     │  │
│  │ (app dev      │  │ search svc   │  │
│  │  platform)    │  │ / knowledge  │  │
│  └──────┬───────┘  └─────────────┘  │
│         │ Prompt                    │
│         ▼                           │
│  ┌──────────────┐                   │
│  │ NewAPI        │──── MaaS LLM     │
│  │ unified API   │     platform     │
│  └──────┬───────┘                   │
│         │                           │
│         ▼                           │
│  Lightweight compute nodes           │
│  910B × 4 (generate replies)        │
└─────────────────────────────────────┘
   │
   ▼
Answer
```

### Customer Value

- **Smoothly handled high concurrency**: The highly available NewAPI model gateway distributed requests across multiple Ascend 910B inference node groups. With rate limiting and circuit breaking, it steadily carried the 500 QPS peak, keeping conference Q&A fully available throughout.
- **Integrated, reliable architecture**: The layered Dify + NewAPI high-availability architecture decouples gateway scheduling, application orchestration, and Ascend/MaaS inference — elastic, scalable, and fault-isolated — serving both conference events and long-term marketing AI business.
- **More accurate knowledge base recall**: Deep tuning of Dify's knowledge base retrieval precisely matched conference materials to answer visitor questions, reducing hallucinations and delivering reliable, compliant answers.

---

## Case 2: A Semiconductor Enterprise — Highly Available NewAPI LLM Gateway for Fine-Grained AI Model Governance and Stable Access

### Customer Needs

- Build a secure, reliable model gateway that runs stably during work-hour peak/burst traffic, ensuring uninterrupted business.
- Allocate RPM rate limits and spending budgets per employee/project, and precisely track token consumption per department/project.

### Current Problems

- 400+ development team members requiring that many keys, but typical model vendors provide fewer than 50 API keys.
- Broad model adoption requiring maintenance of 5-10 different vendor API keys, with high adaptation costs.
- Token consumption was a "black box", making cost control difficult.

### Solution

By deploying a highly available NewAPI LLM gateway through Huawei Cloud Solution Implementations, the enterprise achieved stable, efficient, and controllable model service governance for AI at scale, providing a solid foundation for large model applications in the intelligent automotive electronics field.

**Architecture diagram:**

![Case 2: NewAPI high-availability gateway architecture](images/case2-newapi-ha.png)

**Architecture (text version):**

```
Internal employees (400+)
   │
   ▼
┌─────────────────────────────────────┐
│  NEW API (high-availability)         │
│  Unified API │ Key/budget mgmt │     │
│  Token statistics                    │
└──────┬──────────────────────────────┘
       │ Unified calls
       ├────► MaaS Tokens
       ├────► ModelArts bare metal (Huawei Cloud)
       ├────► Volcengine Doubao Seed Tokens
       ├────► Bailian Qwen Tokens
       ├────► OpenAI GPT Tokens
       ├────► Anthropic Claude Tokens
       └────► Google Gemini Tokens
```

### Customer Value

- **Reliable business**: Managed databases and caches come with built-in backup and recovery, ensuring no data loss.
- **Elastic performance**: During work-hour peak/burst traffic, overall throughput far exceeds the standalone version.
- **Manageable costs**: Precise tracking of token consumption per department/project — from "black-box waste" to "fine-grained operations".
- **Controllable security**: A complete defense closed loop from the network layer to the application layer, from the entrance to the interior.
