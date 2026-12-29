---
title: "SAC Solution Insight Platform: A HomeBox delivery walkthrough"
date: 2026-12-29
tags: [SAC, HomeBox, GitHub, ECS, Terraform]
excerpt: Use SAC to assess an open-source repository, prepare review materials, resolve a deployment port conflict, and check Terraform templates for Huawei Cloud in China and internationally.
---

> **Scope of this example.** This guide contains instructions and 31 illustrations. SAC generated the slides, scripts, and templates shown here. Those files are not included in this documentation package. An isolated test environment simulated the server responses and port conflict. See the [delivery checklist](#results) for what was verified.

[1. Overview](#overview) · [2. Architecture](#architecture) · [3. HomeBox walkthrough](#homebox)

<a id="overview"></a>

## 1. What SAC does

When a team evaluates an open-source project, three questions matter. What problem does it solve? How can we run it on the target server? Can a colleague repeat the deployment on a new server?

SAC brings those tasks together in a web workspace. Developers discover GitHub projects, check runtime requirements, generate slides and Linux scripts, and verify the application on a cloud server. Once the instance passes its checks, the team can export two Terraform templates, one for each Huawei Cloud site, or publish them to a private GitHub repository.

![The SAC workspace with three main sections, a search field, and trending repositories](./images/01-discovery.png)

*Figure 01. Rankings reflect a snapshot. Check the workspace for the collection time and current repository metrics.*

| Workspace | What to do | What a colleague can use |
|---|---|---|
| Project discovery | Search by keyword, enter a repository URL, or browse trending projects | The chosen repository, the commit reviewed, and a pilot recommendation |
| Project library | Revisit an assessment, update project data, and generate files | A two-slide presentation and a reviewable `deploy.sh` |
| Online deployment | Manage servers, check prerequisites, and investigate and retest failed deployments | Instance history, a verified deployment script, and Terraform templates for both sites |

The library tracks the repository. Delivery files record what a user generated for a particular version. Each deployment record identifies the server, parameters, and outcome of one run. A project can have several deployments. Select the instance that passed acceptance before exporting its configuration.

<a id="architecture"></a>

## 2. Platform architecture

### 2.1 From the browser to the target server

In the team edition, SAC and the application run on separate servers. Nginx forwards browser requests to a Node.js service that manages accounts, projects, and tasks. The platform uses Python tools to generate slides or connects to the target by SSH as needed. Users access HomeBox on the target Elastic Cloud Server (ECS).

![Nginx routes workspace requests to the SAC services that manage projects, target ECS instances, and deliverables](./images/sac-architecture.png)

Blue identifies the three workspace modules. Green identifies their resources and outputs. SAC calls AI services on demand and manages storage centrally. The platform schedules work. Check free memory, disk space, ports, and image downloads on the **target ECS**.

### 2.2 Two ways to deliver the same project

A team can review a proposal before deployment. To export an application template, it first needs a running instance that passes the checks. Dashed lines in the diagram mark the verification work left for the receiving team.

![Review materials can be generated first. Template export follows acceptance of the running instance.](./images/sac-delivery.png)

**Why retain the effective settings?** Suppose a port conflict forces the host port to change from `7745` to `51954`. The original script retains the default. The instance record stores the final port. SAC checks the configuration and its fingerprint when generating the verified script and Terraform files so the exported parameters match the tested instance.

### 2.3 Where AI helps

| Stage | AI assistance | How SAC checks the result |
|---|---|---|
| Discovery | Summarize public repository descriptions in Chinese | Prefer existing descriptions and cached data. Flag missing information. |
| Assessment and planning | Read permitted public documentation and source excerpts at a fixed commit, or review redacted environment details | Match known templates first. Check the entry point, ports, dependencies, and deployment scope. |
| Script generation | Suggest settings for projects that need a deployment plan | Generate Bash from controlled templates, check syntax, and keep file generation separate from remote execution. |
| Diagnosis and repair | Explain the failure stage and suggest actions supported by evidence | Recheck instance state, ownership, permissions, and allowed actions. Repeat acceptance checks after changes. |
| Delivery | Reuse an accepted plan | Generate both templates from the deployment record, check HCL and scripts, and let the user decide whether to publish. |

The analysis page distinguishes a preliminary assessment from an in-depth report. Check the source displayed in the diagnostics dialog. A result marked **Local rules** comes from rule checks and should not be counted as a model call.

### 2.4 Shared and personal resources

![Permissions for administrators, internal developers, and guests across projects, servers, deployments, and publishing](./images/sac-access.png)

Developers can test the team default server and edit permitted shared settings such as display names and network policies. An administrator manages shared credentials and the platform default target. A personal default applies only to its owner. Sharing a template grants no access to the instance or its logs. Users on the same ECS still compete for memory, disk space, and ports.

<a id="homebox"></a>

## 3. HomeBox walkthrough

[Set up](#prepare) · [Assess](#analyze) · [Generate files](#deliver) · [Preflight](#preflight) · [Recover](#repair) · [Verify](#accept) · [Export](#terraform) · [Publish](#publish)

### 3.1 Define a task that proves the application works

The team wants to evaluate [sysadminsmedia/homebox](https://github.com/sysadminsmedia/homebox) for household inventory. The test is simple. **Register a projector, assign it to the study, and find it again by searching.** This exercises the user interface and verifies that the application can write and read data.

![HomeBox dashboard showing inventory statistics, new items, and locations](./images/02-homebox.png)

*Figure 02. The [upstream HomeBox screenshot](https://github.com/sysadminsmedia/homebox/blob/1fd28822634a3d5935c002d569559ef46530d4a0/.github/screenshots/2.png) illustrates the intended user experience.*

> **Test setup.** The SAC screenshots show a local workspace with sample accounts and a stored HomeBox snapshot. Server addresses are obscured. Verification on a fresh ECS and GitHub repository creation are documented as procedures. The screenshots use the Chinese interface.

<a id="prepare"></a>

### 3.2 Sign in and select the environment

Sign in with an internal developer account assigned by an administrator. Guests can read public assessments and reports. Administrators can open **Account management** from the account menu to add members, assign roles, or disable accounts.

| Sign in | Assign roles as an administrator |
|:---:|:---:|
| ![Figure 03. Sign-in form](./images/03-login.png) | ![Figure 04. Administrator, developer, and guest accounts](./images/04-accounts.png) |

If needed, configure your AI service on first sign-in. Enter the API endpoint, model ID, protocol, and key. Choose the diagnostic permissions and select **Test connection and save**. Model requests use each developer’s own API. HomeBox has a predefined template, so you can choose **Configure later**.

![Figure 05. Personal AI settings, diagnostic permissions, and connection test](./images/05-personal-ai.png)

Open **Personal settings → Server management**. This example uses the team default ECS. If it has insufficient capacity, select **Add server**, enter your target, and verify the SSH fingerprint before saving. Setting a personal default affects only your future selections.

| Team default ECS | Personal target |
|:---:|:---:|
| ![Figure 06. Server management and the default target](./images/06-servers.png) | ![Figure 07. Adding a server and setting a personal default](./images/07-personal-host.png) |

### 3.3 Find the right repository

In **Project discovery**, search for `homebox`. Confirm that the owner is `sysadminsmedia` to avoid projects with similar names. You can also enter `sysadminsmedia/homebox` or the full GitHub URL.

![Figure 08. Search results with repository owner, description, and analysis action](./images/08-search.png)

**Start analysis** adds a new repository to the library. The screenshot shows **View analysis** because this repository was already there. You can browse daily, weekly, and monthly rankings without adding every listed repository.

<a id="analyze"></a>

### 3.4 Assess suitability for a single-server pilot

Read the deployment assessment at the top of the page. The HomeBox result indicates that SAC can deploy the official image, mount a dedicated data volume, and expose a single application endpoint.

![Figure 09. HomeBox compatibility, version, repository metrics, and deployment recommendation](./images/09-analysis.png)

| Field | Example value | Meaning |
|---|---|---|
| Analysis commit | `1c4bda3d` | Snapshot used for the repository assessment |
| Release source | `1fd28822` | Source for the selected HomeBox `0.27.1` release |

Review **Core capability verification** and **Customer scenarios and value**. Turn the preliminary assessment into a concrete test. For example, sign out and back in, then search for the projector. To verify persistence across container recreation, run a separate test that preserves the volume.

![Figure 10. Capabilities and customer scenarios to consider for the pilot](./images/10-scenes.png)

### 3.5 Continue from the project library

Search for `homebox` in **Project library**. Choose **View analysis** to return to the assessment or open **Delivery files**. Filter by delivery status to find projects with existing presentations or scripts.

![Figure 11. Filtering the project library by repository name and delivery status](./images/11-library.png)

For a new release, select **Update data** on the analysis page, confirm the version and deployment method, and regenerate the files you need. Running instances keep their original records and continue running the existing version.

<a id="deliver"></a>

### 3.6 Generate two slides for review

In **Delivery files**, keep the default script port of `7745` and select **Generate PPT and deployment script**. Both files are generated together and can be prepared before the review meeting.

![Figure 12. Script configuration, generation action, and two output files](./images/12-generate.png)

Download `solution-insight.pptx` from SAC. The first slide explains why the team chose HomeBox. The second records the proposed solution. Agree on scope first, then discuss integration and any business capabilities still to be tested.

![Figure 13. The first slide covers the project, scenarios, value, and deployment architecture](./images/13-slide.png)

![Figure 14. The second slide records the Chinese and English names, category, and tags](./images/14-slide.png)

### 3.7 Read the Linux script and deployment policy

Once generation finishes, the page shows two downloads and **Configure online deployment**. You can deliver the files at this point or proceed to deployment in SAC.

![Figure 15. The presentation, Linux script, and deployment configuration action](./images/15-delivery.png)

These five lines from the generated `deploy.sh` define the runtime settings.

```bash
port="${APP_PORT:-7745}"
image='ghcr.io/sysadminsmedia/homebox:0.27.1-rootless'
target='7745'
data_path='/data'
path='/api/v1/status'
```

- `port` specifies the configurable host port. HomeBox continues to listen on `target` port `7745` inside the container.
- The script checks the image digest and CPU architecture, mounts a dedicated volume at `/data`, and checks the status endpoint and home page.
- SAC uses a template pinned to a specific release. If a project lacks a matching template, an authorized developer can select **Generate AI deployment plan**. Check the proposed web entry point and dependencies. Gather more evidence if the entry point is unclear.

<details>
<summary>Where can I find other tested deployment options?</summary>

Open **Online deployment → Tested solutions** to compare service components, memory requirements, and business checks. A tested label records a successful check for a particular version. Consult the instance status for current availability. This walkthrough uses the official HomeBox image template.

![Figure 27. Tested deployment options and acceptance criteria](./images/27-stacks.png)

</details>

<a id="preflight"></a>

### 3.8 Run preflight checks and choose a host port

Select **Configure online deployment** and verify the target server name and address. In the first preflight check, the default host port `7745` is occupied. Leave the container port unchanged, select **Use 51953**, and wait for the next check.

| First check, port conflict | Second check, acceptance criteria |
|:---:|:---:|
| ![Figure 16. Port conflict and suggested replacement](./images/16-conflict.png) | ![Figure 17. Updated preflight results and acceptance criteria](./images/17-preflight.png) |

Review the results in this order.

1. **SSH and dependencies.** Confirm that SAC can connect and the target has Bash, Docker, curl, and other prerequisites.
2. **Architecture and capacity.** Confirm that the image supports the target architecture. Check available memory and disk space. This template uses `256 MiB` as a cold-start threshold. Size production resources separately.
3. **Ports and network.** Check port availability and image version lookup. Verify the actual download and digest when pulling the image.
4. **Acceptance criteria.** Review the volume, status endpoint, and HomeBox home page. Record the port that users will test externally.

**SAC leaves the existing ECS security group unchanged.** Restrict inbound access to the selected TCP port to trusted tester addresses, check the host firewall, and then acknowledge public exposure in SAC. Repeat these checks whenever the server or port changes.

### 3.9 Start deployment and find the operation history

Select **Start deployment**. In **Online deployment**, locate HomeBox by server, status, or name. The **Deploying** status indicates that SAC has submitted the task. Open **Operation history** to review each attempt and its stages.

![Figure 18. The deployment in progress with the selected target and port](./images/18-deploy.png)

If the instance reaches **Running**, skip to [application acceptance](#accept). Here another task takes the port after preflight but before the container starts. A preflight check reports current availability without reserving the port.

<a id="repair"></a>

### 3.10 Diagnose the conflict and confirm a new deployment

**Locate the failure.** Find the instance under **Needs attention**. The operation history shows a container start failure. There is no need to collect repository data again or regenerate the presentation.

![Figure 19. Failed instance with actions for diagnosis and redeployment](./images/19-failed.png)

**Review the evidence.** Select **AI automatic diagnosis**. The source shown here is **Local rules**. Port `51953` is unavailable and SAC finds no matching running container for this instance. It suggests changing the host port.

![Figure 20. Diagnostic source, failed stage, port state, and proposed repair](./images/20-diagnosis.png)

**Confirm the change.** Select **Preview repair** and compare `51953` with `51954`. Check the security group and firewall for the new port, remove obsolete rules, acknowledge the change, and select **Confirm repair and redeploy**. Run diagnosis again if the proposal has expired or the instance has changed.

![Figure 21. Comparison of the original and proposed host ports](./images/21-repair.png)

**When can SAC retry automatically?** L1 provides read-only diagnosis. L2 allows a developer to preview and approve a repair. For public web instances with a working primary model and the fallback channel disabled, users can authorize automatic repair for this run on the confirmation page. Eligible failed instances also offer **AI repair and retry**.

![Three paths for a failed deployment, including manual confirmation and authorized automatic repair](./images/sac-recovery.png)

The version used here allows up to **three automatic retries**. SAC stops earlier if the failure repeats, the repair has already been attempted, or evidence is insufficient. Port changes always require manual confirmation, as shown in Figures 20–23.

> **A different HomeBox failure.** On December 24, 2026, one recorded run reported a missing image name or version during image retrieval and relay. Review the registry, pinned version, and image mapping for that error. A port change cannot resolve it. Another instance passed the page checks that day and was removed on December 26. These records establish neither automatic recovery of the first instance nor current public availability.

<a id="accept"></a>

### 3.11 Verify the application and manage the instance

Return to **Online deployment** and check the HomeBox version, target server, and new port `51954`. In **Operation history**, compare the initial failure with the new deployment.

![Figure 22. Status, address, and delivery actions after redeployment](./images/22-running.png)

![Figure 23. Original deployment and retry for the same instance](./images/23-history.png)

For a real pilot, retain evidence at all three levels.

| Level | Test | Pass criteria |
|---|---|---|
| Target server | Check platform status and select **Refresh status** if needed | `/api/v1/status` returns HTTP 200 and valid status data. The home page returns 200 and identifies HomeBox. |
| User access | From an authorized computer, open the public address shown on the instance card | The full page loads and the expected sign-in flow is available. |
| Business task | With a test account, create the location “Study” and the item “Projector SAC-001”. Sign out, sign in again, and search. | The item appears and its location is still “Study”. |

If the server check succeeds but the browser times out, verify the public IP, effective port, security group, and firewall. If the page opens but saving fails, review the application logs and volume write access.

**Manage the instance.** Refresh the status periodically if the pilot continues. To stop it, review the options under **More actions → Uninstall**. The default retains data. A full removal also clears resources such as the instance volume. Removing a platform record leaves the remote application in place. Verify cleanup before deleting the record.

<a id="terraform"></a>

### 3.12 Export the accepted configuration to Terraform

Choose **Download Terraform** on the running HomeBox instance. If **Verified script** is available, download the effective `deploy.sh` and compare it with the original script in the project library.

![Figure 24. Template checks for both sites and a reminder to test on a fresh ECS](./images/24-terraform.png)

After the checks pass, select **Download Terraform ZIP** in SAC. The archive contains two files. Choose the `main.tf` for the target site.

```text
homebox-terraform/
├── china/
│   └── main.tf
└── intl/
    └── main.tf
```

Both templates include the ECS flavor parameter `ecs_flavor`, an Ubuntu image lookup, networking, a security group, an initialization script, and the service URL. Verify that the export reflects the final repair.

| Check | Example value | Purpose |
|---|---|---|
| Application ingress | `ports = "51954"` | Open the final host port |
| Initialization script | `export APP_PORT="51954"` | Start the script with the same host port |
| Container endpoint | `target='7745'` | Forward requests to the original HomeBox listener |
| Sole output | `homebox_url` ending in `:51954` | Combine the new elastic IP and service port |

> **Check allowed sources before applying a template.** In this example, the exported `huaweicloud_networking_secgroup_rule.service` permits all IPv4 sources on the application port by default. Restrict `remote_ip_prefix` to the trusted sources needed for the pilot. The `ssh_source_cidr` setting controls SSH only. Existing host rules do not transfer automatically to the new ECS.

### 3.13 Verify an independent deployment on a fresh ECS

The successful checks in Figure 24 cover local template and script validation. A fresh ECS must download dependencies from its own network, start the container, and serve users. Record the selected region and template fingerprint for an independent test.

1. **Select the file.** Use `china/main.tf` for the China site or `intl/main.tf` for the international site. Check the flavor, available images, bandwidth, billing settings, budget, and cleanup time before creating resources.
2. **Check the download path.** An independent deployment has no workspace relay. If the source is unreachable, the China template can use `sac_image_map` to point to a trusted registry that mirrors the same version and digest.
3. **Verify initialization.** After provisioning, run the following read-only checks on the new ECS. Confirm that initialization finished and the HomeBox container stays up.
4. **Retest externally.** Open the new `homebox_url` from an authorized network and repeat the [inventory and search task](#accept). Record the result and release test resources as scheduled.

```bash
cloud-init status --long
docker ps -a --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
curl -fsS http://localhost:51954/api/v1/status
```

Replace `51954` with the port in the exported template. If provisioning succeeds but no container appears, check initialization. If the container restarts repeatedly, inspect its logs. If the local endpoint works but external access fails, check the public network path.

<a id="publish"></a>

### 3.14 Publish templates to a private GitHub repository

An administrator selects the target organization under **Platform settings → GitHub publishing**, configures the GitHub App, and tests the connection. Developers can publish eligible deliverables. Administrators maintain the publishing settings.

![Figure 25. GitHub App configuration for an example organization](./images/25-github-config.png)

On a running instance that passed acceptance, select **Publish to GitHub**. SAC derives the repository name `sac_insight_homebox` from the English project name. Check the organization, private visibility, source version, acceptance time, and digests of both files.

![Figure 26. Publication preview with the target private repository and both template digests](./images/26-publish.png)

After confirmation, **Create and publish** creates the repository, commits the files, and verifies remote content. Select **Open repository** to check visibility, commit ID, and both templates. Resolve any conflict shown in the preview if an existing repository is associated with different artifacts. Publication does not provision an ECS.

To let colleagues reuse the templates, select **Share template** on the instance card. Recipients can download or publish them from **Delivery files**. Ending sharing affects future access only. Previously downloaded files and published repositories remain available to their holders.

<a id="results"></a>

### 3.15 Close the pilot with a delivery checklist

| Output | What this example demonstrates | Evidence to retain during a real delivery |
|---|---|---|
| Project assessment | Two slides generated from a repository snapshot | Repository link, analysis commit, release, and review decision |
| Linux script | Script generated and image version and check path inspected | Original script, verified script, and effective port |
| Recovery | Port conflict, manual confirmation, and redeployment simulated in isolation | Actual failure stage, changes, and retest results |
| Application access | Upstream dashboard screenshot only. Public business acceptance remains unverified. | Actual URL and projector search result |
| Terraform | Two templates exported. Archive structure, HCL, scripts, and ports checked. | Template fingerprints, initialization results on a fresh ECS, and external checks |
| GitHub | Publication preview generated. No repository created. | Private repository URL, commit ID, and file digests |

The pilot is complete once a colleague uses the delivered template to start HomeBox on a fresh ECS, registers “Projector SAC-001” in “Study”, and finds the same item and location after signing in again.
