---
title: "Skill: Network & Security Group Query"
date: 2026-12-28
tags: [Network, Network Ops, Security Groups]
excerpt: "Read-only query of security-group rules, open ports and VPC/ELB/NAT/VPN/DNS."
link: https://github.com/huaweicloud/huaweicloud-skills/tree/master/skills/network/ops/huawei-cloud-network-query
linkText: View skill source
---

## Overview

**Network & Security Group Query** provides read-only retrieval of Huawei Cloud network resources (VPC/EIP/ELB/NAT/VPN/DNS). It quickly pulls security-group ingress/egress rules, finds ports exposed to 0.0.0.0/0 and orphaned security groups, and queries network topology, ELB, NAT, VPN and DNS.

- Security-group rules and open-port inspection
- VPC/subnet/route/firewall
- ELB/NAT/VPN/DNS queries

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud/huaweicloud-skills --skill huawei-cloud-network-query
```

After installation, run the bundled environment check (`scripts/check_env.sh`) to install dependencies and validate credentials; configure credentials via `HUAWEICLOUD_SDK_AK` / `HUAWEICLOUD_SDK_SK`. Never paste AK/SK directly in the conversation.

## Example Prompts

```text
List security groups that open port 22 to 0.0.0.0/0.
```

```text
Find orphaned security groups not attached to any instance.
```

```text
Show the subnets and route tables in the vpc-prod VPC.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | ≥ 3.6 |
| Huawei Cloud Python SDK | Latest |

## Permissions

- VPC / security group read-only
- EIP / ELB / NAT / VPN / DNS read-only
