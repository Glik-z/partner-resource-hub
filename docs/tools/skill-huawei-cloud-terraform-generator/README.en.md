---
title: "Skill: Huawei Cloud Terraform Generator"
date: 2026-12-28
tags: [AIOps, Batch Ops]
excerpt: "Generate compliant Huawei Cloud Terraform from natural language and deploy."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/devtools/terraform/huawei-cloud-terraform-generator
linkText: View skill source
---

## Overview

**Huawei Cloud Terraform Generator** turns natural-language architecture descriptions into standard, compliant Huawei Cloud Terraform (IaC) templates covering VPC, security groups, ECS, RDS, ELB, OBS and more, with separated variables, `terraform plan` validation and user-approved `terraform apply`.

- Natural language to Terraform configuration
- Covers network/compute/database/load-balancing/storage resources
- Validation, plan repair loop and confirmation-gated deploy

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-terraform-generator
```

Configure Terraform provider credentials via `HW_ACCESS_KEY` / `HW_SECRET_KEY` (add `HW_SECURITY_TOKEN` for temporary credentials). Never paste AK/SK directly in the conversation.

## Example Prompts

```text
Generate a Huawei Cloud Terraform config with an RDS MySQL 8.0 instance (rds-order-01) and an ELB in cn-north-4.
```

```text
Use Terraform to build a test environment in cn-north-4 - one VPC, two 8vCPU/16GB ECS instances and one RDS MySQL 8.0 instance - and run terraform plan to validate.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Terraform | ≥ 1.x |
| Huawei Cloud Terraform Provider | Latest |

## Permissions

- Create permissions for target resources (VPC, ECS, RDS, ELB, OBS, etc.)
