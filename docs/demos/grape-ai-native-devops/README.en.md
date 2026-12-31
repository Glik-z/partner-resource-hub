---
title: Grape AI-native DevOps platform and pilot guide
date: 2026-12-31
tags: [Grape, Agentic DevOps, Git, A2A, CodeArts]
excerpt: Follow 13 slide screenshots to learn how Grape orchestrates agents in a Git repository, records delivery evidence, and supports a pilot with one repository and one task type.
---

Grape organizes multi-agent work around a Git repository. From clarifying feedback through implementing a change, each stage produces a work item, an execution record, or a deliverable the team can trace. This guide follows the original 13-slide presentation in order. Each section embeds a full slide and uses the speaker notes to explain its components, steps, and verification methods. The UI captures show the state at the time they were taken. The pilot steps and acceptance criteria guide verification in a reader's own environment.

## Presentation

[Open the Grape AI-native DevOps platform presentation (original Chinese PPTX)](<./files/Grape AI 原生 DevOps 平台介绍.pptx>)

The embedded presentation supports paging, full-screen viewing, and download. The original PPTX is also available in the project attachments. Open the downloaded file to view animations or special fonts. Slide screenshots retain their original language.

| Reading goal | Slides |
| --- | --- |
| Understand the platform and its roles | Slides 01–04 |
| Configure a scene and run agent collaboration | Slides 05–08 |
| Trace task evidence and verify delivery | Slides 09–11 |
| Choose a pilot scope and define acceptance criteria | Slides 12–13 |

## 1. Platform capabilities and agent roles

### Slide 01 · How Grape puts multiple agents into repository collaboration

![Slide 01. Grape cover showing four elements of repository collaboration and five development stages](./images/slide-01.png)

The four cards on the right answer four questions. The **Git repository** uses Issues and PRs to identify the work item and the code changed for it. **Scene orchestration** uses Agent roles, Skill instructions, and A2A handoffs to assign responsibility, define the work, and select the next participant. The **execution runtime** provides the environment and tools through Worker and Engine. **Execution records** provide status, duration, and evidence in Pipeline and logs.

The workflow at the bottom starts with feedback collection and continues through triage, implementation, quality verification, deployment, and operations. Follow a real requirement through the later slides to see what each stage receives, produces, and hands off. This presentation builds on earlier material about CodeArts development practices and the 码道 training environment. During customer evaluation, verify the repository, development environment, runtime, and integration interfaces for the chosen products.

### Slide 02 · Connecting development context through Issues, PRs, and task records

![Slide 02. Four collaboration mechanisms covering the repository, agents, Skills, and execution records](./images/slide-02.png)

Each of the four panels describes a form of collaboration evidence. Issues capture requirements and defects. Branches, commits, and PRs show implementation and review. Agents take on clarification, assignment, coding, verification, and deployment, carrying the task identifier, work summary, and next objective in a handoff. A Skill defines the method and output. Project knowledge supplies architecture, test criteria, and repository constraints. Pipeline stages, participating agents, and durations can be checked against Issues, PRs, and logs.

For example, a developer picking up a triaged defect can check reproduction and acceptance conditions in the Issue, see the changes in the PR, and look up verification results and open problems in the task records. People and agents use the same references when work changes hands. The team makes requirement, merge, and release decisions at its agreed checkpoints.

### Slide 03 · The four architecture layers and their handoffs

![Slide 03. Grape architecture with collaboration entry points, orchestration, execution runtime, and project assets](./images/slide-03.png)

| Layer | Components in the screenshot | What to check during integration or review |
| --- | --- | --- |
| Collaboration entry points | GitHub / GitCode and Issue / PR, Requirement Center, project scenes, Pipeline, Chat Agent, IM channels, and OpenAPI | Confirm which repository and work item originated the event and where the team can find that same item. |
| Scene orchestration | Role nodes, Skills, and working branches, Webhook and A2A, and human confirmation of requirements, merges, and releases | Check which scene an event matches, which node can receive the handoff, and where human review is required. |
| Execution runtime | Worker, Engine, and outputs such as commits, PRs, test results, and deployment feedback | Verify the environment, tools, and access. Check actual outputs to confirm execution. |
| Project assets | Project knowledge, official, repository-level, and personal Skills, and Pipeline status, timing, and logs | Confirm where the rules come from, what scope they apply to, and whether execution can be reconstructed afterward. |

Read the diagram by following one Issue. An entry point associates the event with the repository. The scene selects the role and next node. The runtime executes the relevant Skill, and commits, PRs, test results, or logs are linked back to the task. Project assets inform and record the work throughout. The diagram groups capabilities by responsibility. Verify the actual topology and database for the selected version and environment.

### Slide 04 · What the five types of agent produce

![Slide 04. VOD, Issue, Coding, QA, and SRE responsibilities, deliverables, and human decisions](./images/slide-04.png)

| Agent | Input and action | Typical output and handoff check |
| --- | --- | --- |
| VOD | Collect feedback and add context, impact, and expectations so it can be tracked | A clarified requirement. Check that it maps to the source feedback and has understandable acceptance criteria. |
| Issue | Identify the task type and add labels, routing details, and assignment | A triaged Issue. Check that the next node has enough information to begin. |
| Coding | Implement a change using repository context and revise it after review | Commits and a PR. Check the scope, Issue association, and commit. |
| QA | Run the review, tests, or scans specified by the scene | A review and verification result. Identify the tested commit and confirm that an issue can be returned to Coding. |
| SRE | Build, deploy, or operate within the environment and authorization provided | Execution and environment feedback. Check the version, destination, and outcome. |

The five roles are nodes in the general development scene. Actual deliverables depend on the selected Skill and project conventions. Chat Agent is an entry point for questions or initiating collaboration. The slide assigns human decisions at the bottom. The product owner confirms requirements and acceptance criteria, the code owner decides on the merge, and the release owner approves release according to environment authorization.

## 2. Configuring a scene and running a handoff

### Slide 05 · Applying the general development scene to a repository

![Slide 05. General development scene UI showing five nodes with their Skills and engine assignments](./images/slide-05.png)

The UI across the top shows VOD, Issue, Coding, QA, and SRE from left to right. Each card shows the role, its Skill, and engine assignment. The captured Skills are Developer Feedback Analysis (CLI), Advanced Issue Operations (CLI), Code Implementation (CLI), PR Review and Workflow Quality Review (CLI), and Cloud Deployment (CLI). Every engine field shows “Broadcast” (广播). Check the actual bindings when reusing the scene.

1. Apply the general development scene from the scene marketplace to the target repository. Confirm that it creates an independently configurable repository-level scene.
2. Check the enabled roles, working branch, and downstream nodes. Confirm that the next node can receive the handoff in the current scene. Coding and QA receive work through configured A2A handoffs in this example.
3. Verify that each Skill resolves and that the Engine assignment matches the execution environment. For long-term team use, identify the access scope and maintainer of repository-level Skills.
4. Run a small task and confirm that the trigger, downstream task, and outputs belong to the target repository. A saved scene verifies configuration. A successful handoff with a real output verifies that it works.

### Slide 06 · How A2A transfers context and records outcomes

![Slide 06. A2A trigger, handoff, and execution record, plus Coding and QA iteration and failure diagnosis](./images/slide-06.png)

The top panels distinguish the work item, dispatch, and execution. A repository event or preceding task identifies the repository, Issue or PR, and bound scene. The handoff carries the target Agent, task identifier, and summary. The server checks whether the target can receive the task. The receiving node creates a task event once it starts. The team can then advance, wait, or request revisions.

For a Coding-to-QA handoff, Coding opens a PR and requests QA. QA records the scope and result for the relevant PR and commit. If changes are needed, Coding submits a new version under the same work item and starts a new verification round for that commit. Retain the originating task ID, downstream event, and Issue or PR reference, and match each outcome to its code version.

When troubleshooting, verify that the trigger arrived and that the next node can receive the work, then check the Skill and Engine. For a retry after a network interruption, the slides describe using an idempotency key according to the API contract. Check downstream events and task counts for duplicate dispatches and compare them with the linked PR status. Record a business revision as a new verification round tied to its code version.

### Slide 07 · Distinguishing Worker devices, Engine instances, and agent roles

![Slide 07. Engines and Workers UI showing five online engine instances and three engine types](./images/slide-07.png)

The UI has separate **Engines** and **Workers** tabs. The screenshot shows **5 online Engine instances** of three types, `codearts`, `hermes`, and `opencode`, with 3 instances of `opencode`. These figures come from that capture. A Worker device provides tools, networking, and a working directory. One Worker can host multiple Engine instances. An Engine executes a Skill in a task context. An Agent is the role responsible for the task in the scene.

Start with the tools, permissions, and dependencies the target Skill needs. Check the device in Workers, then check availability, installation, health, and scene labels in Engines. Run a controlled task to verify model access, authorized repository reads or writes, and build dependencies. Confirm that its output lands in the intended repository and branch. The `codearts` label identifies an Engine type in the screenshot. Verify CodeArts Repo and pipeline integrations separately in the customer environment.

### Slide 08 · Reusing Skills and repository knowledge

![Slide 08. Official, repository-level, and personal Skills alongside project boundaries, conventions, and decisions](./images/slide-08.png)

The Skills on the left describe how to do the work and what to produce. Official Skills cover common stages. Repository-level Skills can encode project checks, tool use, and output formats. Personal Skills suit individual testing. Before sharing them across repositories, check bindings, permissions, and how copying works. Project knowledge on the right explains what the repository requires, including service and directory boundaries, build and test conventions, release rules, and prior review decisions.

For example, bind a repository-level QA Skill that requires the tested commit, verification scope, and results in its report. Provide test directories and acceptance criteria as project knowledge. Run one task and check both the report format and the actual scope. When reusing it in another repository, verify Skill resolution, knowledge associations to the target scene or Agent, and whether the result follows local conventions. Verify automatic knowledge retrieval against the chosen version and its execution records.

## 3. Tracing evidence, approving delivery, and checking deployment boundaries

### Slide 09 · Reading Pipeline handoff state and deliverables

![Slide 09. Historical Grape Pipeline UI with stage cards, an Issue and PR list, and a diagnostic notice](./images/slide-09.png)

The historical screenshot shows Pipeline for the `grape-dev/grape` project. At the top, the selected task displays `Issue #2726`, its owner, and four cards for VOD, Issue, Coding, and QA. The four cards shown are `Done`. The table below lists Issue and PR titles, parent items, durations, agents, stages, scenes, and owners. The yellow banner notes that some tasks have yet to generate Pipeline events. Each status applies to the task and stage shown at the time.

Start with the Issue or PR and confirm the repository, scene, owner, and current stage. Open the linked PR to check the commit, review, and verification results against the pipeline entry. If work stalls, use events, timing, and logs to distinguish waiting for review, dispatch issues, execution failures, and validation failures. For a record without events, check the source Issue or PR and the handoff evidence before deciding whether to dispatch again, revise, or wait for review.

### Slide 10 · Who verifies review, release, and failure handling

![Slide 10. Delivery matrix showing development stages, agent outputs, and team decisions](./images/slide-10.png)

| Stage | Evidence from agents | What the team verifies |
| --- | --- | --- |
| Change enters review | Coding's PR and change summary, and QA review, test, or scan results | Check the impact, acceptance criteria, and tested commit. Decide on the merge under repository protection rules. |
| Version enters an environment | SRE build or deployment records, the destination, and the task result | Check the artifact version, environment, authorization, release approver, and rollback version. |
| Failure needs action | The blocked Pipeline stage, logs, and linked Issue, PR, or deployment | Identify who owns the retry, revision, or rollback. Review the new outcome with the original failure. |

The actual tests, scans, and merge gates depend on the repository, Skill, and CI configuration. In an authorized test environment, the pilot can include a controlled QA check failure. Verify that the task records the cause, returns to the appropriate owner, and links revalidation after a revision to the same work item. If releases are in scope, also verify isolation, deployment permissions, approval evidence, and rollback results.

### Slide 11 · Verifying open-source integration and self-hosting requirements

![Slide 11. Four evaluation areas covering repository integration, persistence, runtime, and data and permissions](./images/slide-11.png)

1. **Repository and interfaces.** The deck lists GitHub / GitCode OAuth, repository events, and OpenAPI. Confirm the target Git provider and authorization scope. Use an event in a test repository to verify Webhook delivery, Issue and PR reads, and permitted writes. Check authentication, event support, and read/write scope for CodeArts Repo or another enterprise Git provider against its actual interfaces.
2. **Self-hosting and persistence.** The deck records Grape as MIT-licensed. Its cited deployment documentation describes SQLite as the default backend and includes a MySQL-compatible backend configuration. Confirm the selected backend, persistent volumes, backup and recovery, and operational ownership. Spot-check configuration and task records after a test restart.
3. **Runtime and model.** Check the Worker, Engine, model credentials, build tools, and network dependencies for the chosen scene. Use a real task to verify repository access, tool execution, and output writeback.
4. **Data and permissions.** Verify where source code and logs reside, where model data goes, and which token scopes and network routes are allowed. Check how Skills are reviewed. Verify repository write access and deployment credentials separately, and identify the owner of production release approval.

In earlier parts of this material, 码道 and cloud desktops provide the development environment. Where a customer already uses CodeArts, verify repository, event, and pipeline interfaces individually. Record which steps connect and which require additional configuration.

## 4. Choosing a pilot and recording acceptance evidence

### Slide 12 · Comparing three pilot scenarios and what to measure

![Slide 12. Comparison of teams with high feedback volume, multiple repositories, and repeatable delivery needs](./images/slide-12.png)

| Team | Pilot entry point | Comparison measures and verification |
| --- | --- | --- |
| Product team receiving frequent feedback | VOD collects and clarifies, and Issue Agent triages and assigns work | Measure time from feedback to a dispatchable Issue and clarification rounds. Check similar submissions for context, impact, and acceptance conditions. |
| Team maintaining multiple delivery repositories | Coding and QA work on the same PR with a repository Skill shaping the output | Measure time from a ready Issue to first PR, revision rounds, and manual review time. Spot-check that the PR and QA result refer to the same commit. |
| Partner reusing a delivery method | Apply scene templates, repository-level Skills, and knowledge entries across repositories | Record manual setup after applying a template, onboarding time, and whether outputs meet the same criteria across repositories. |

Prefer projects that already work in Git, have independently verifiable changes, and have an owner who can maintain Skills. Record task type and reason for waiting. Mark environment queues, pending approvals, and missing requirement information so processing time can be compared across similar tasks. The scenarios guide pilot selection. The customer pilot supplies the measured results.

### Slide 13 · Verifying the smallest path with one repository and one task type

![Slide 13. Issue, Coding, and QA pilot path with acceptance evidence for scope, efficiency, quality, and permissions](./images/slide-13.png)

The left panel shows the smallest pilot path, **Issue → Coding → QA**. Start with one repository that has real backlog items. Select a task type that can be verified independently and define which items qualify. Check whether an Issue triggers Coding, the resulting PR refers to the same work item, and QA records verification for the relevant commit. The right panel defines four acceptance dimensions.

- **Scope.** Check the actual repository, task type, scene, and trigger path. Verify the path using the Issue, PR, and task events.
- **Efficiency.** Compare median time for similar items from “ready for development” to first PR and to completed review. Record manual takeovers and revision counts. Define the start and end events, sample size, and how waiting time is counted.
- **Quality.** Spot-check changes, test evidence, and human review. Keep failure examples, logs, and the corresponding revised version for later review.
- **Permissions.** Check engine isolation, repository write access, and credential scope. If deployment is in scope, verify environment authorization, approval, and rollback evidence as well.

The pilot deliverables include scene and Skill settings, representative Issues, PRs and test results, baseline and pilot comparison records, and failure analysis. Use this evidence to decide whether to expand to more repositories or add deployment. Agree on target metrics with the customer.

## Verify one pilot from start to finish

These steps assume access to the target Git repository, permission to configure scenes, and an available execution environment. Use records from your own pilot to verify the path shown in the presentation.

| Step | Action | Expected evidence |
| --- | --- | --- |
| 1 | Select one repository and one task type. Record a comparable baseline, acceptance criteria, and owners. | A sampled backlog item has a business goal, expected output, authorization scope, and measurable passing criteria. |
| 2 | Apply the repository-level scene and check the downstream path for Issue, Coding, and QA, their Skill bindings, and the actual Engine. | Each node resolves its Skill, the target Engine is available, and the branch and environment match the agreement. |
| 3 | Process a controlled Issue and follow A2A through the Coding PR and QA result. | The originating task, downstream event, Issue, PR, and tested commit refer to the same work. |
| 4 | Verify a failure or revision in an authorized test environment. Inspect the logs, then rerun validation. | The failed stage and owner are identifiable, the rerun is linked to the new commit, and the original evidence remains available. |
| 5 | Collect comparison records and samples for scope, efficiency, quality, and permissions. | The evidence is traceable. Use the agreed acceptance criteria to decide whether to expand to other repositories or add deployment. |

## Sources cited in the presentation

These links are from the speaker notes and point to the Grape repository commit cited in the deck.

- Platform, license, and deployment. [Grape README (Chinese)](https://github.com/grape-dev/grape/blob/c85ef30a4f775b91f9c911699d951334288b6cce/README.zh.md) · [MIT License](https://github.com/grape-dev/grape/blob/c85ef30a4f775b91f9c911699d951334288b6cce/LICENSE) · [Deployment guide (Chinese)](https://github.com/grape-dev/grape/blob/c85ef30a4f775b91f9c911699d951334288b6cce/docs/DEPLOYMENT.zh.md)
- Scene and handoff interfaces. [Scenes OpenAPI](https://github.com/grape-dev/grape/blob/c85ef30a4f775b91f9c911699d951334288b6cce/docs/openapi/06-scenes.md) · [A2A OpenAPI](https://github.com/grape-dev/grape/blob/c85ef30a4f775b91f9c911699d951334288b6cce/docs/openapi/12-a2a.md)
- Skill and knowledge interfaces. [Skills OpenAPI](https://github.com/grape-dev/grape/blob/c85ef30a4f775b91f9c911699d951334288b6cce/docs/openapi/05-skills.md) · [Knowledge OpenAPI](https://github.com/grape-dev/grape/blob/c85ef30a4f775b91f9c911699d951334288b6cce/docs/openapi/07-knowledge.md)
