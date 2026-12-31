---
title: Huawei Cloud DWS Configuration Planning and Sizing Skill for Migration and Greenfield Scenarios
date: 2026-12-30
tags: [DWS, Huawei Cloud, Data Warehouse, Sizing, Coupled Storage-Compute, Decoupled Storage-Compute]
excerpt: Derive a single minimum-spec DWS cluster plan from inbound data volume and workload characteristics for migration or greenfield scenarios, and generate a 5-sheet Excel report with capacity growth and scale-out recommendations.
---

## Use Cases

Use this skill when you are migrating a data warehouse such as Greenplum, Teradata, or Doris to Huawei Cloud DWS, or building a new DWS cluster from scratch, and need to decide between coupled and decoupled storage-compute, pick a node flavor, and determine the node count.

The skill performs local formula-based calculations only. It does not create cloud resources, reserve IP addresses, or call Huawei Cloud APIs. It always outputs **one minimum-spec plan** (the smallest compute surplus that meets all constraints), rather than a Plan A / Plan B comparison.

Start it by mentioning trigger words such as "DWS planning", "DWS sizing", "DWS cluster planning", "DWS node spec", "data warehouse migration to DWS", "DWS capacity planning", or "DWS scale-out".

## Solution Architecture

The planning workflow has six phases: requirement survey → architecture mode confirmation → CPU core calculation → node flavor selection → storage capacity and growth reserve → report output.

| Phase | Main Work |
| --- | --- |
| Requirement survey | Collect scenario type, inbound data volume, deployment region, architecture mode, workload and query characteristics, plus optional competitor configuration, daily increment, and retention period |
| Architecture mode confirmation | Choose coupled or decoupled storage-compute based on data scale and hot data profile; set the storage high watermark |
| CPU core calculation | Migration: match competitor total cores. Greenfield: 1 core per 100GB of inbound data, ×1.3 for compute-intensive workloads |
| Node flavor selection | Scan the DWS dedicated flavor catalog for the single-flavor combination that satisfies hard constraints with the minimum compute surplus, and auto-generate a four-step formula-chain rationale |
| Storage capacity and growth reserve | Convert high watermark, cache policy, and index space into per-node capacity; estimate the scale-out point from the daily increment |
| Report output | Produce a structured Markdown report and a 5-sheet Excel report |

The two architecture modes differ as follows:

| Architecture | Applicable Scenario | Full Data Location | Local Disk Usage | High Watermark |
| --- | --- | --- | --- | --- |
| Coupled | <20TB, high performance | Local SSD cloud disks | Full hot dataset | 70% |
| Decoupled | ≥20TB, or low hot data ratio / fast growth | OBS object storage | Hot data cache | 80% |

For decoupled storage-compute, the cache basis follows this priority: custom hot data volume > hot window of N days > cost-optimized (50%) / performance-optimized (100%, default). Both "window" and "custom" are fixed cache modes: the local cache does not scale with total data volume, while growth is absorbed elastically by OBS.

Hard selection constraints are **≥16 vCPU and ≥64GB per node, and ≥3 nodes (high availability)**. CPU-to-memory ratios come in two series, 1:4 (balanced / HTAP) and 1:8 (memory-optimized / compute-intensive), and a single cluster cannot mix ratios. The flavor catalog is sourced from Huawei Cloud official document `dws_01_00018` (updated 2026-07-31), using DWS-dedicated names (`dwsx2`, `dwsx3`, `dwsax3`, `dwsk2`, etc.) rather than general-purpose ECS or MRS flavors such as aC9/ac7.

## Procedure

1. Prepare a Python 3 environment and install the dependency.

```sh
pip install openpyxl
```

2. Trigger the skill in a conversation and confirm the key decision points: scenario type, total inbound data volume, deployment region, architecture mode, whether the workload is compute-intensive, and whether point queries are frequent. For migrations, add competitor total CPU cores and memory ratio; for decoupled storage-compute, add the cache strategy. Optionally provide daily incremental data (GB/day) and data retention period (months).

3. Derive CPU cores, select the minimum-spec node combination, and verify storage capacity through the formula chain. The report generation script is `scripts/generate_dws_report.py` and must be executed through the skill's `action=exec`; direct shell execution is prohibited.

4. Review the structured Markdown report and the generated `DWS_Sizing_Report_<YYYYMMDD>.xlsx`.

Main input parameters and defaults:

| Parameter | Condition | Default |
| --- | --- | --- |
| Scenario type, total inbound data volume, deployment region, architecture mode | Required | N/A |
| Compute-intensive, frequent point queries | Required | Non-compute-intensive; index space defaults to +30% with annotation |
| Competitor CPU cores and memory ratio | Migration only | Falls back to `ceil(inbound data volume/100GB)` when not provided |
| Source cluster survey | Migration / takeover | 5 groups, 20 items; calibrates matching cores and hot data criteria |
| Cache strategy | Decoupled only | Performance-optimized 100% |
| Daily incremental data, retention period | Optional | Growth prediction enabled only when both are provided |

## Verification

Take a migration scenario as an example: Greenplum with 96 cores / 768GB (1:8), 5TB inbound data, coupled storage-compute, few point queries, and region `cn-north-4`. The recommended result should be `dwsx2.h.8xlarge.4.c7n` (32 vCPU / 128GB) × 3 nodes, totaling 96 vCPU / 384GB, with 2500GB storage per node (5120GB ÷ 70% ÷ 3 ≈ 2438GB, rounded up to the nearest 100GB).

The generated Excel report should contain 5 sheets:

| # | Sheet | Content |
| --- | --- | --- |
| 1 | Config Recommendation Overview | Single recommended plan + four-step formula-chain rationale |
| 2 | Resource and Storage Calculation | CPU core derivation and storage/cache capacity calculation |
| 3 | Selection Decision Rationale | Key decision points + candidate flavor comparison table |
| 4 | Capacity Growth and Scale-out Recommendations | Daily increment × retention period → scale-out time point; outputs N/A if not both provided |
| 5 | Decoupled OBS Spec | OBS capacity and package tier; marked N/A for coupled scenarios |

Verification checklist:

- Single node ≥16 vCPU and ≥64GB; node count ≥3.
- For both coupled and decoupled architectures, CPU is derived from **total inbound data volume**; the cache ratio only affects cache disk allocation, not CPU cores.
- Daily incremental data does not participate in initial CPU or node derivation; it is used only for growth reserve and scale-out pacing.
- All default values (index space +30%, performance-optimized 100% cache, etc.) must be explicitly annotated in the report; silent defaults are not allowed.
- Migration scenarios must distinguish logical volume from physical volume including replicas (e.g., Doris defaults to 3 replicas), and calibrate matching cores from source CPU utilization; the memory ratio is based on the DWS query profile rather than copied from the source.

## Boundaries and Notes

- A compute surplus difference ≤0.5% is treated as a tie; choose the combination with fewer nodes to avoid degrading into many small nodes.
- Storage capacity is derived from the high watermark and index space, with per-node capacity rounded up to the nearest 100GB; no replica space reservation is needed (configured size equals usable capacity).
- Index space is +30%~50% for high-concurrency point queries; typical reporting workloads with wide-table scans need no extra index space.
- When multiple cache strategies are provided, priority is custom > window > cost/performance, and the effective strategy must be explained to the user.
- OBS capacity is estimated from total inbound data volume and rounded up to package tiers of 50TB / 100TB / 200TB / 500TB / 1024TB / 5120TB.
- For inbound data below 100GB, core derivation yields 1 core, but the ≥16 vCPU per node constraint makes the actual minimum spec 16 cores × 3 nodes.

## Code Structure and References

```text
huawei-cloud-dws-spec-planner/
├── SKILL.md                        # Main workflow, output rules, parameters, and edge cases (v2.5.1)
├── _user_meta.json                 # Skill metadata
├── scripts/
│   └── generate_dws_report.py      # 5-sheet Excel report generator
└── references/
    ├── acceptance-criteria.md      # Spec output acceptance criteria
    ├── cpu-sizing-algorithm.md     # CPU core calculation (migration / greenfield)
    ├── ecs-flavor-catalog.md       # DWS dedicated flavor catalog (1:4 / 1:8)
    ├── excel-report-template.md    # Excel report template and report_data structure
    ├── iam-policies.md             # Permission requirements (no API permissions needed)
    ├── single-plan-algorithm.md    # Single-plan minimum-spec selection algorithm
    ├── sizing-scenarios.md         # Common planning scenarios (A-F, with daily increment examples)
    ├── source-cluster-survey.md    # Source cluster survey checklist (5 groups, 20 items)
    ├── storage-calculation.md      # Storage capacity calculation rules
    └── verification-method.md      # Output verification and validation methods
```
