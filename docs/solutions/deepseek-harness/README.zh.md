---
title: 一键部署 DeepSeek Harness
date: 2026-12-29
tags: [DeepSeek, ECS, AI Agent]
excerpt: 在华为云 ECS 上部署 DeepSeek Harness，通过 Web 界面开发和调试智能体。
---

> 方案来源：华为云解决方案实践
> https://www.huaweicloud.com/intl/zh-cn/solution/implementations/deploying-deepSeek-harness.html

## 解决方案介绍

DeepSeek Harness（简称 DSH）是 DeepSeek 开源的全插件化 AI Agent 运行时框架。本方案将其部署在华为云弹性云服务器（ECS）上，提供可直接访问的 Web GUI 界面，支持 AI Agent 的开发、调试、插件扩展和私有化部署。

**适用客户**：AI Agent 开发与调试、私有化 AI Agent 平台、插件生态研究与测试。

**应用场景：**

**软件研发・代码 Agent**

- *存量代码库工程自动化*：读取完整仓库结构，批量代码重构、语法版本迁移、接口替换、变量重命名；自动跑单元测试、解析堆栈报错，迭代修复 Bug；批量生成/更新 README、接口文档。
- *代码 Agent 批量处理（PTC 模式）*：模型输出 TS 编排脚本，合并大量工具调用，减少 LLM 往返轮次，适合多文件批量修改、批量脚本执行、大规模代码扫描，降低 Token 开销。
- *Agent 能力基准评测*：极简模式仅保留 bash + 文件编辑器，剥离额外插件干扰，统一环境对比各家大模型的 Agent 实操能力，做标准化 Benchmark，可复现、可回放执行过程。

**企业私有化 Agent 平台建设**

- *一切即插件，私有智能体基座*：插件化替换模型适配器、沙箱、存储、权限、UI，无需修改框架源码；配置工具白名单、目录访问控制、高危操作人工审批，搭建企业内部 Agent 工作台。
- *Agent 定制开发平台*：基于创造模式开发自定义 Agent 预设与业务插件，对接企业内部 API、知识库、MCP 工具；建设内部自动化工作流，如文档处理、数据批量分析、运维自动化。
- *可审计的 Agent 生产环境*：message 统一落地 log 存储，Append-only 轨迹日志完整留存系统提示、推理、工具调用、返回结果、审批事件；支持会话 Fork、Replay 回放，用于问题排查、合规审计、效果对比。

**方案优势：**

- **全插件化架构**：
  - *无特权核心*：模型适配器、Agent 循环、工具注册表、沙箱、会话存储、审批策略、Web UI 全部是插件，Agent Loop 本身也可替换，不需要 fork 源码修改框架内核。
  - *热插拔 + 可逆副作用*：运行时挂载/卸载插件，插件卸载自动回滚全部副作用，不内存泄漏，不用重启服务。
  - *Profile/Bundle 配置组装*：通过配置文件拼装整套 Agent 能力，官方 4 种模式（标准/PTC/极简/创造）和自定义插件包地位完全平等。
- **完整可审计、可回放的事件溯源体系**：
  - *Append-only 追加式轨迹日志*：记录全部原始事件：系统提示、推理内容、每一次工具调用、返回结果、子 Agent 调度、审批事件；不是只存对话消息。
  - *会话 Fork、Replay 回放*：可以完整复现任意一次 Agent 执行过程，用于调试 Agent、复现 bug、做 Agent Benchmark。
  - *原生可观测*：Token 计量、KV-Cache 命中率、工具耗时内置埋点，Web 界面直接展示执行底层细节。
- **基于华为云 RFS 一键自动化部署，开箱即用**：
  - *快速部署*：无需手动搭 VPC、ECS 等底层资源，设置密码后点击即可完成 DeepSeek Harness 全栈环境。
  - *开箱即用*：Agent 底座、WebUI、沙箱、存储、权限策略一次性就绪，拿到即可开展 Agent 开发、评测、业务验证。
  - *云原生托管*：支持资源栈统一生命周期管理：部署、更新、销毁、变更溯源，适配企业私有化云上落地。

## 架构描述

### 单机版部署（预估费用：0.2 USD，部署时长：10 分钟）

基于 Flexus 云服务器 X 实例快速部署 DeepSeek Harness，架构包括以下基础设施和云服务：

- **Flexus 云服务器 X 实例**：用于搭建 DeepSeek Harness。
- **弹性公网 IP EIP**：提供 DSH 服务器访问公网和被公网访问能力。

![DeepSeek Harness 部署架构图](images/architecture-standalone.jpg)

## 开始使用

1. 登录华为云控制台，进入方案详情页，点击「开始部署」。
2. 按提示设置密码并确认费用，基于 RFS 一键完成全栈环境部署。
3. 部署完成后，通过 EIP 访问 DSH 的 Web GUI，选择模式（标准/PTC/极简/创造）即可开始 Agent 开发与调试。

方案详情与部署指南：https://www.huaweicloud.com/intl/zh-cn/solution/implementations/deploying-deepSeek-harness.html
