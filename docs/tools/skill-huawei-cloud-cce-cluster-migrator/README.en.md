---
title: "Skill: CCE Cluster Migration Assistant"
date: 2026-12-28
tags: [Migration, Container Migration]
excerpt: "Migrate open-source or third-party K8s workloads to Huawei Cloud CCE."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/container/cce/huawei-cloud-cce-cluster-migrator
linkText: View skill source
---

## Overview

**CCE Cluster Migration Assistant** migrates standard Kubernetes or third-party cloud workloads (YAML workloads, Ingress, ConfigMap, Secret, storage volumes on EVS/SFS Turbo/OBS) to Huawei Cloud CCE with automatic adaptation, using Velero for backup/restore and traffic cutover.

- Source cluster assessment and CCE sizing
- Image sync to SWR and PV/PVC migration
- ConfigMap/Secret migration and traffic cutover

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-cce-cluster-migrator
```

This skill accesses Huawei Cloud through hcloud (KooCLI). Configure CLI credentials first (`hcloud configure`) and make sure `hcloud configure list` shows a valid profile. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Assess the node count and workload size of the prod-k8s cluster and plan the target CCE cluster spec in cn-north-4.
```

```text
Migrate the PV/PVCs and ConfigMaps from the default and web namespaces in prod-k8s to the prod-cce CCE cluster and cut over traffic.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| hcloud (KooCLI) | Latest |
| kubectl | Latest |
| velero / k8clone | Latest |
| skopeo / image-migrator | Latest |

## Permissions

- CCEFullPolicy (or CCEMigrationOperatorCustomPolicy)
- SWRFullAccessPolicy
- EVSFullAccessPolicy
- VPCFullAccessPolicy
- ELBFullAccessPolicy
