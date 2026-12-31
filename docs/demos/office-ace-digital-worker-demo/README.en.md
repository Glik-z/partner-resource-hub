---
title: "Teach Office Ace your workflow: create a digital worker from one demonstration"
date: 2026-12-30
tags: [Office Ace, browser-use, Skill, Digital worker]
excerpt: Demonstrate a June usage lookup in LATAM, then ask for May in EMEA. Explore three desktop exchanges and try the browser demo to see when the worker verifies a result, pauses or rejects it.
---

<script setup>
import Lab from './Lab.vue'
</script>

::: info Scope
These China-site tests are for reference only. The Office Ace desktop session used a local console with fictional data. Readers outside China can use the playground without installing Office Ace or signing in to a cloud account.
:::

## Why did a 900-hour example produce an 815-hour result?

I showed Office Ace how to check June usage in Latin America (LATAM). For the next request, I switched to Europe, the Middle East and Africa (EMEA), selected May and moved the report button. The worker had to remember the sequence **month → region → usage report** and read a fresh value each time.

| Test | What happened | Reported value |
| --- | --- | --- |
| Reordered controls | The first lookup failed. One retry passed verification. | 815 hours |
| Two identical labels | The worker found two candidates and paused. | None |
| Wrong month | The worker rejected the mismatched receipt. | None |

## Teach a task in your browser {#playground}

Select **Watch a demo**, follow the action log and choose **Run skill**. To record it yourself, select **Start teaching**, then **2026-06 → LATAM → Resource usage** and **Generate skill**. The new target defaults to EMEA in May 2026.

<Lab lang="en" />

Try **Renamed**. Inspect the proposed label before approving it and retrying. Switch to **Duplicate** or **Wrong month** and watch where execution stops. Which values reach the verified history?

The playground uses predefined rules. It saves the skill and verified aliases in this browser. Clear them with the button below the controls. The exported SKILL.md describes a task for a compatible runner. The playground does not connect to Office Ace or install skills. Download lab.html from the attachments to practice offline.

## Inside the Office Ace desktop session

The next three screenshots show one China-site session in the original Chinese. The sidebar, account details and unrelated conversations have been cropped out. Select any image to enlarge it.

### 1. Demonstrate the lookup with a script

The first request was to demonstrate the task only. Office Ace ran demo.py, which used a customized browser-use tool to click through the local page. After correcting a module import issue, it saved the action sequence and the June LATAM receipt of 900 hours to demo.json.

![Office Ace runs the script and reads 900 hours](./images/client1.png)

### 2. Generate a skill from the recorded actions

Office Ace wrote SKILL.md using demo.json and the project runner specification. It preserved the month-first order, English and Chinese report labels, and stop conditions. The runner parsed the file with read_skill. The skill was never installed globally.

![Resource Usage Verifier steps, accepted labels and validation](./images/client2.png)

### 3. Execute with a new region and month

Office Ace invoked run.py with the new file. The runner required one matching button per step and checked the region, month, metric and unit on the receipt. The first attempt produced no reading. A retry verified **EMEA | 2026-05 | USAGE | HOURS 815**. The two exceptions were recorded in results.json and excluded from the readings. Neither counts as zero usage.

![Desktop results showing the first failure, retry and three outcomes](./images/client3.png)

## Teach a second task and reconcile three invoices

Select **Teach another task**, then **APAC → 2026-04 → Monthly invoice**. Notice how the action log now starts with the region. These captures come from separate browser and runner tests.

![Recording the region, month and invoice actions](./images/learn.png)

Generate the skill and expand its preview. The region and month become parameters. The invoice type FINAL and currency USD remain mandatory.

![Generated skill with parameter placeholders](./images/manifest.png)

Choose May 2026 and the original layout, then select **Run all regions**. APAC contributed USD 13,020, EMEA 15,150 and LATAM 17,280 for a total of **USD 45,450**. Switch to June to verify a total of USD 45,990.

![Three regional receipts and the verified May total](./images/batch.png)

### Continue after a button moves

The invoice button moved to the right. Its unique label still identified the report, and the runner verified USD 15,150 for May in EMEA.

![The runner finds the invoice after controls move](./images/move.png)

### Pause before clicking identical labels

Two buttons say Monthly invoice. Selecting the region and month does not tell the worker which button to click.

![Two identical invoice buttons pause the lookup](./images/duplicate.png)

### Reject a stale receipt after clicking

The request was for May. The receipt shows USD 14,970 for April. A batch stops on this mismatch and produces no total.

![May is selected but the receipt shows April](./images/stale.png)

## What did the digital worker actually learn?

Compare the two usage receipts from the opening example. Which parts of the workflow carried over to the new request?

| | Demonstration | New request |
| --- | --- | --- |
| Inputs supplied for each run | LATAM · 2026-06 | EMEA · 2026-05 |
| Recorded sequence | Month → region → usage report | Month → region → usage report |
| Reading from the page | 900 hours | 815 hours |

### Look inside the skill

Here is the task manifest from the SKILL.md file Office Ace generated in the second exchange, reformatted for readability. Can you find 900 or 815?

~~~json
{
  "version": 1,
  "task": "USAGE",
  "steps": ["month", "region", "open"],
  "aliases": ["资源用量", "Resource usage", "用量清单", "Usage report"]
}
~~~

Neither value appears in the file. **The demonstration captured the sequence. Each run supplies a month and region.** The `steps` array sets the order of clicks, `task` identifies the usage report and `aliases` lists accepted Chinese and English button labels. The project runner can load the saved file again with different inputs.

### How does it find a button that moved?

The customized browser-use tool looks up controls by label. The runner requires exactly one match per step, then checks the region, month, metric and unit on the receipt. These checks are built into the runner. The demonstration supplies an action sequence for this console. Other sites may require different rules.

- **Moved button** — The initial lookup failed. A retry located a unique match and the receipt verified at 815 hours.
- **Duplicate labels** — Two candidates matched. The worker paused before clicking so a person could resolve the ambiguity.
- **Wrong month** — The worker read a value but withheld it because the month differed. A missing verified reading cannot be reported as zero.

### One last test: can you check April usage in APAC without teaching it again?

[Return to the playground](#playground). If the invoice skill is active, select **Watch a demo** once to restore the usage example. Keep the usage skill, change the target to **APAC, 2026-04**, select **Original** and choose **Run skill**.

::: details Check your result
Expect **730 hours** in the simulated console. The raw receipt should read `APAC | 2026-04 | USAGE | HOURS 730`. Now switch to **Wrong month** without changing the request. Even if a number appears on the page, the verified history should gain no new entry.
:::
