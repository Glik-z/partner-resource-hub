---
title: "Skill: Cloud Billing Mapping & Instance Selection"
date: 2026-12-28
tags: [Migration, Migration Planning]
excerpt: "Map AWS/Azure bills to Huawei Cloud instance selections and export an inventory."
link: https://github.com/huaweicloud-samples/migration-to-huawei-cloud/tree/main/skills/migration-to-huawei-billing-mapper
linkText: View skill source
---

## Overview

**Cloud Billing Mapping & Instance Selection** accepts AWS/Azure billing reports or resource inventories, automatically parses specs, disk types and network config, maps each to the most cost-effective Huawei Cloud instance families and generations, and exports a deliverable migration inventory.

- Parse AWS/Azure billing files or inventories into structured data
- Per-category product matching and spec recommendation
- Check regional availability and propose alternatives
- Export the migration inventory to Excel

## Installation

Node.js ≥ 18 is required to run `npx skills`. Install this skill with npx:

```bash
npx skills add huaweicloud-samples/migration-to-huawei-cloud --skill migration-to-huawei-billing-mapper
```

This skill runs mainly locally and does not require Huawei Cloud credentials; if hcloud is installed and configured, it can be used to verify regional availability of target specs.

## Example Prompts

```text
This is our AWS bill from last month - help me map it to corresponding Huawei Cloud instance types and put together a migration inventory.
```

```text
Analyze this Azure inventory and recommend corresponding Huawei Cloud specs.
```

## Dependencies

| Dependency | Version |
| --- | --- |
| Python | 3 |
| markitdown | Latest |
| uv | Latest |
| pandas、openpyxl | Latest |
| aspose-cells-python | Latest |
| hcloud (KooCLI) | Latest |

## Permissions

- No Huawei Cloud credentials required (local)
- Optional: hcloud read-only (regional availability check)
