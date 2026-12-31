---
title: One-Click Deployment of DeepSeek Harness
date: 2026-12-29
tags: [DeepSeek, ECS, AI Agent]
excerpt: Deploy DeepSeek Harness on ECS and use its web interface to develop and debug agents.
---

> Source: Huawei Cloud Solution Implementations
> https://www.huaweicloud.com/intl/zh-cn/solution/implementations/deploying-deepSeek-harness.html

## Solution Overview

DeepSeek Harness (DSH) is a fully plugin-based AI Agent runtime framework open-sourced by DeepSeek. This solution deploys it on Huawei Cloud Elastic Cloud Server (ECS), providing a directly accessible Web GUI for AI agent development, debugging, plugin extension, and private deployment.

**Target customers**: AI agent development and debugging, private AI agent platforms, plugin ecosystem research and testing.

**Application scenarios:**

**Software Development · Code Agent**

- *Legacy codebase engineering automation*: Read the complete repository structure; batch code refactoring, syntax version migration, interface replacement, variable renaming; automatically run unit tests, parse stack traces, and iteratively fix bugs; batch generate/update README and API docs.
- *Code agent batch processing (PTC mode)*: The model outputs TS orchestration scripts that merge large numbers of tool calls, reducing LLM round trips — ideal for multi-file batch modifications, batch script execution, and large-scale code scanning, lowering token overhead.
- *Agent capability benchmarking*: Minimal mode keeps only bash + file editor, stripping away extra plugin interference. Compare the hands-on agent capabilities of different LLMs in a unified environment — a standardized, reproducible, replayable benchmark.

**Enterprise private agent platform**

- *Everything is a plugin — a private agent foundation*: Plugin-based replacement of model adapters, sandboxes, storage, permissions, and UI without modifying framework source code. Configure tool whitelists, directory access controls, and manual approval for high-risk operations to build an internal enterprise agent workbench.
- *Agent customization development platform*: Develop custom agent presets and business plugins in creative mode, connecting to internal APIs, knowledge bases, and MCP tools. Build internal automation workflows such as document processing, batch data analysis, and ops automation.
- *Auditable agent production environment*: Messages are uniformly persisted to log storage. Append-only trajectory logs fully retain system prompts, reasoning, tool calls, results, and approval events. Session fork and replay support troubleshooting, compliance audits, and effect comparison.

**Solution advantages:**

- **Fully plugin-based architecture**:
  - *No privileged core*: Model adapters, agent loop, tool registry, sandbox, session storage, approval policy, and Web UI are all plugins — even the Agent Loop itself is replaceable, with no need to fork the source code or modify the framework kernel.
  - *Hot-pluggable + reversible side effects*: Mount/unmount plugins at runtime. Unloading a plugin automatically rolls back all its side effects — no memory leaks, no service restarts.
  - *Profile/Bundle configuration assembly*: Assemble a complete set of agent capabilities through configuration files. The 4 official modes (Standard/PTC/Minimal/Creative) and custom plugin bundles have exactly equal standing.
- **Complete, auditable, replayable event-sourcing system**:
  - *Append-only trajectory logs*: Record all raw events — system prompts, reasoning content, every tool call, results, sub-agent dispatch, approval events — not just conversation messages.
  - *Session fork and replay*: Fully reproduce any agent execution run for debugging agents, reproducing bugs, or running agent benchmarks.
  - *Natively observable*: Built-in instrumentation for token metering, KV-Cache hit rates, and tool latency — the Web UI shows underlying execution details directly.
- **One-click automated deployment on Huawei Cloud RFS, out of the box**:
  - *Rapid deployment*: No need to manually set up VPC, ECS, or other underlying resources — set a password and click to complete the full DeepSeek Harness environment.
  - *Out of the box*: The agent foundation, WebUI, sandbox, storage, and permission policies are ready at once — start agent development, evaluation, and business validation immediately.
  - *Cloud-native hosted*: Unified resource stack lifecycle management — deploy, update, destroy, change tracing — suitable for enterprise private cloud landing.

## Architecture

### Standalone deployment (Estimated cost: 0.2 USD, deployment time: 10 minutes)

Rapidly deploy DeepSeek Harness on a Flexus X instance. The architecture includes the following infrastructure and cloud services:

- **Flexus Cloud Server X Instance**: Used to host DeepSeek Harness.
- **Elastic IP (EIP)**: Provides the DSH server with public network access and inbound reachability.

![DeepSeek Harness deployment architecture](images/architecture-standalone.jpg)

## Getting Started

1. Log in to the Huawei Cloud console, go to the solution details page, and click "Deploy Now".
2. Set the password and confirm the cost as prompted — the full-stack environment is deployed with one click based on RFS.
3. After deployment, access the DSH Web GUI via the EIP, select a mode (Standard/PTC/Minimal/Creative), and start agent development and debugging.

Solution details and deployment guide: https://www.huaweicloud.com/intl/zh-cn/solution/implementations/deploying-deepSeek-harness.html
