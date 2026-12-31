---
title: Migrate workloads without renumbering private IPs
date: 2026-12-29
tags: [Private NAT, VPC, SMS, DRS]
excerpt: Use transit addresses to connect overlapping networks during server and database migration.
---

## When to use private NAT

Data center applications often store private addresses in configuration files, allowlists and reports. Renumbering these systems can cost more than moving them. If the existing network layout must stay intact and both workload VPCs use `192.168.0.0/24`, ordinary peering cannot route directly between the overlapping ranges.

Huawei Cloud Private NAT Gateway maps each server to a separate private address. The servers can communicate across overlapping subnets while retaining their original addresses.

## Architecture

Give each workload VPC a transit VPC. Allocate distinct, non-overlapping transit ranges and addresses, then peer the two transit VPCs.

- Department A maps `192.168.0.3` to `10.1.0.11` through its private NAT gateway.
- Department B maps `192.168.0.3` to `10.2.0.22` through its own gateway.
- Department A reaches the server in B by connecting to `10.2.0.22`.

![Private NAT gateways, transit addresses and VPC peering](./images/topology.png)

Both hosts keep their private addresses and use the other host's mapped address for communication. The same approach maps the source database to `10.1.0.33` and the DRS instance to `10.2.0.11`. DRS reads the source through its transit address.

[Reference architecture for preserving data center addresses with private NAT](https://support.huaweicloud.com/intl/zh-cn/bestpractice-natgateway/privatenat_bestpractice_0002.html)

## Test scenarios

1. Use Server Migration Service (SMS) to copy all server data to a Huawei Cloud ECS with the same private IP.
2. Use Data Replication Service (DRS) to move self-managed MySQL to RDS for MySQL while preserving the application connection address.

## Resource plan

| Resource | Name | CIDR or address | Subnet | Purpose |
| :------------ | :------------------- | :------------- | :--------- | :----------------------------------------------------------- |
| VPC | Department A | 192.168.0.0/24 | subnet-A | Workload VPC for A |
| | Department B | 192.168.0.0/24 | subnet-B | Workload VPC for B |
| | Transit 1 | 10.1.0.0/24 | ext_sub_T1 | Transit network for A's private NAT gateway |
| | Transit 2 | 10.2.0.0/24 | ext_sub_T2 | Transit network for B's private NAT gateway |
| Transit IP | Department A | 10.1.0.11 | — | Address B uses to reach A |
| | Department B | 10.2.0.22 | — | Address A uses to reach B |
| | Source database | 10.1.0.33 | — | Address DRS uses to reach MySQL |
| | DRS | 10.2.0.11 | — | Mapped DRS address |
| ECS | ECS A | 192.168.0.3 | — | A's server |
| | ECS B | 192.168.0.3 | — | B's server |
| | ecs-mysql | 192.168.0.8 | — | Source MySQL host |
| RDS | rds-mysql | 192.168.0.8 | — | Target RDS for MySQL instance |
| Private NAT gateway | private-nat-A | — | — | Gateway in A's workload VPC |
| | private-nat-B | — | — | Gateway in B's workload VPC |

Both ECSs intentionally use `192.168.0.3` to test the overlapping address ranges.

## Procedure

#### Step 1. Create the VPCs

1. Sign in to the management console and open the VPC list.
2. Choose **Create VPC**.
3. Create the four VPCs in the resource plan.

![Four VPCs with identical CIDR blocks on the two workload networks](./images/vpc-list.png)

#### Step 2. Create the servers

1. Open **Elastic Cloud Server** and choose **Buy ECS**.
2. For ECS A, select pay-per-use billing, the required region, flavor and public image. Keep the other defaults and continue to network settings.
3. Select A's VPC and `subnet-A`. Manually assign `192.168.0.3`. Allow ports 22 and 3389 and ICMP from the necessary test sources in the security group.

   ![Manual assignment of 192.168.0.3 in the ECS network settings](./images/ecs-network-config.png)

4. Sign in as root and verify the address with `ifconfig`.

   ![The inet field shows 192.168.0.3](./images/ecs-ifconfig.png)

5. Repeat for the remaining planned servers.

#### Step 3. Allocate transit addresses

1. Under **Networking**, open **NAT Gateway**, select **Private NAT Gateways** and open **Transit IP Addresses**.

   ![Transit IP tab on the private NAT page](./images/nat-transit-ip-tab.png)

2. Choose **Create Transit IP Address**.
3. For A, select Transit 1 and `ext_sub_T1`. Select manual assignment and enter `10.1.0.11`.

   ![Each transit address belongs to a transit VPC and subnet](./images/transit-ip-list.png)

4. Allocate the other transit addresses in the resource plan.

#### Step 4. Create the gateways and DNAT rules

1. Open **Networking > NAT Gateway > Private NAT Gateways**.
2. Choose **Buy Private NAT Gateway**. The example uses CN South-Guangzhou, `private-nat-A` and A's workload VPC. Keep other defaults and choose **Buy Now**.
3. Open the gateway, select **DNAT Rules** and choose **Add DNAT Rule**.
4. Select all ports for this test, subnet `ext_sub_T1` and transit IP `10.1.0.11`. Select **Server** and choose ECS A.

   ![DNAT rule mapping all test ports to ECS A](./images/dnat-rule-add.png)

5. Repeat steps 2 through 4 for `private-nat-B` in B's VPC. Map all test ports on `10.2.0.22` in `ext_sub_T2` to ECS B.

#### Step 5. Route traffic to each private NAT gateway

1. Open **Networking > Virtual Private Cloud** and select **Route Tables**.
2. Open A's workload route table and choose **Add Route** on the basic information page.
3. Enter `10.2.0.0/24` or a narrower destination if appropriate. Choose **NAT Gateway**, verify that A's private gateway is selected and save.

   ![Route for 10.2.0.0/24 through private-nat-A](./images/route-dept-a.png)

4. Return to the list, open B's workload route table and add a route.
5. Set the destination to `10.1.0.0/24` and the next hop to B's private NAT gateway.

   ![Route for 10.1.0.0/24 through private-nat-B](./images/route-dept-b.png)

#### Step 6. Peer the transit VPCs

1. Open **Networking > Virtual Private Cloud > VPC Peering Connections**.
2. Create `peering-TtoT` with Transit 1 as the local VPC and Transit 2 as its peer in the current account. Choose the project containing the peer VPC. The peering example shows `cn-north-4`. Use the project for your actual deployment region.

   ![Peering connection between Transit 1 and Transit 2](./images/peering-create.png)

3. Go to **Route Tables**. In the Transit 1 table, add a route to `10.2.0.0/24` through the peering connection.

   ![Transit 1 route through peering-TtoT](./images/route-transit1.png)

4. In the Transit 2 table, add a route to `10.1.0.0/24` through `peering-TtoT`.

   ![Transit 2 route through peering-TtoT](./images/route-transit2.png)

#### Step 7. Test both directions

1. Open **Compute > Elastic Cloud Server** and connect to ECS A and ECS B using VNC.
2. On ECS A, run `ping 10.2.0.22` to reach ECS B.

   ![Ping from A to 10.2.0.22 with zero packet loss](./images/ping-dept-a-to-b.png)

3. On ECS B, run `ping 10.1.0.11` to reach ECS A.

   ![Ping from B to 10.1.0.11 with zero packet loss](./images/ping-dept-b-to-a.png)

Successful tests in both directions confirm the transit addresses, DNAT rules, workload routes and peering connection work together. Proceed to migration testing.

## Test 1. Migrate a server with SMS

Move ECS A to ECS B on Huawei Cloud. Each server retains `192.168.0.3` on its own network.

![SMS Agent communicating with the target through DNAT address 10.2.0.22](./images/sms-topology.png)

[SMS migration guide](https://support.huaweicloud.com/intl/zh-cn/qs-sms/sms3_02_0002.html)

#### 1. Obtain access keys for the destination account

Open **My Credentials > Access Keys** to view or create an access key. Store the downloaded AK/SK securely. The secret is available for download only once.

![Access key management page](./images/sms-ak-sk.png)

#### 2. Install the migration agent on the source

1. In the SMS console, select **Migration Agent**.
2. In the Linux agent section, choose **Link**. Review the service statement. After acceptance, copy the download command and run it on the source server.
3. Extract the package and open `SMS-Agent/agent/config`.
4. In `g-property.cfg`, set `targetip` to the destination DNAT mapping `10.2.0.22` and save.

   ![The targetip setting in g-property.cfg](./images/sms-agent-targetip.png)

5. Return to the `SMS-Agent` root and run `./startup.sh`.

![Agent requesting confirmation before collecting server information](./images/sms-agent-confirm.png)

6. When prompted, provide the destination account's AK, SK and the SMS domain for the destination region.

   ![Prompts for the access keys and SMS domain](./images/sms-agent-ak-sk.png)

   Copy the domain from the **Migration Agent** page in the SMS console.

   ![Regional SMS domain on the agent page](./images/sms-domain.png)

7. The message `sms agent start up successfully` confirms startup. The agent begins reporting source server information.

   ![Agent startup confirmation](./images/sms-agent-started.png)

#### 3. Check the source status

Sign in to SMS with the destination account. Find the newly registered source in **Migration Servers** and verify its stage is **Ready**.

![Registered source in the migration server list](./images/sms-server-list.png)

#### 4. Configure and start migration

1. Choose **Set Destination** in the destination column. **The source ECS requires an EIP** for agent communication with the management service in this example. Migration data travels over the private network.
2. Under basic settings, select **Private** for the network type and complete the remaining fields.
3. Select the existing ECS B as the destination.

4. Continue to **Confirm Configuration** and check both servers, the network and the disks.

5. Choose **Save Configuration and Start Migration**. Review the risk notice before confirming. Follow individual subtasks in **Task Tracking**.

   ![File migration and other subtasks at 100 percent](./images/sms-task-progress.png)

#### 5. Verify incremental synchronization

1. Create a test file under `/opt` on ECS A and choose **Synchronize** in the console.

   ![Synchronization action in the server list](./images/sms-sync-button.png)

2. Open the task status. Verify that all subtasks finish at 100%.

   ![Successful resynchronization with completed subtasks](./images/sms-sync-result.png)

3. Sign in to ECS B and compare the contents of the test file.

   ![The destination copy of /opt/test.txt matches the source](./images/sms-file-verify.png)

ECS B keeps `192.168.0.3`. Redirect traffic to Huawei Cloud at cutover without changing the application's configured server address.

## Test 2. Migrate self-managed MySQL to RDS for MySQL

Move MySQL from `ecs-mysql` to `rds-mysql`. Both use `192.168.0.8`. DRS reaches the source through its transit address and the destination on its own network.

![Source database mapped to 10.1.0.33 and DRS mapped to 10.2.0.11](./images/drs-topology.png)

[DRS migration guide](https://support.huaweicloud.com/intl/zh-cn/realtimemig-drs/drs_04_0088.html)

#### 1. Prepare the databases

Provision the planned ECS, install MySQL and provision RDS for MySQL. Match database names, accounts and character sets on both sides.

#### 2. Create a migration task

Choose an inbound migration with MySQL as both engines. Select **VPN or Direct Connect** and target instance `rds-mysql`. Use the planned migration subnet and instance address `192.168.0.11`. Complete the remaining settings and start creation.

![VPN or Direct Connect with migration instance address 192.168.0.11](./images/drs-create-task.png)

#### 3. Test source and destination connectivity

Enter source transit address `10.1.0.33`, port 3306 and the migration database user. Choose **Test Connection**.

![Successful source connection through 10.1.0.33](./images/drs-source-test.png)

Enter the RDS address, username and password and choose **Test Connection**.

![Successful target connection at 192.168.0.8](./images/drs-target-test.png)

#### 4. Select migration settings

Choose conflict handling, objects, users and incremental DDL handling for your workload. Enable incremental migration for frequently updated databases to capture writes made during the full transfer.

![Object, user and filter settings](./images/drs-migration-settings.png)

#### 5. Run prechecks

Check disk space, parameters and character sets. For each failure, follow the diagnostic guidance to adjust the source or destination configuration and run the check again.

![Database parameter check failing at 98 percent](./images/drs-precheck.png)

Continue only after all checks pass.

![All prechecks passed](./images/drs-precheck-pass.png)

#### 6. Compare parameters

Review general and performance settings side by side. The comparison highlights values that could change application behavior after cutover, such as `max_connections` increasing from 151 to 2500. The comparison itself does not modify the migration.

![Source and target max_connections values of 151 and 2500](./images/drs-param-compare.png)

#### 7. Confirm the task

Check the migration mode, network type, VPC, subnet and source address. Start immediately or schedule the task for later.

![Confirmation of full and incremental migration](./images/drs-task-confirm.png)

#### 8. Check the target

Sign in to RDS and run `SELECT * FROM user_test;` to confirm that the rows arrived.

![Migrated user_test rows on RDS](./images/rds-query-result.png)

## Operational notes

- **Address planning.** Keep transit ranges distinct from one another and from the workload and data center networks. Assign a unique transit IP to each mapped instance.
- **DNAT scope.** The test uses all ports. Restrict production mappings to the ports each service requires.
- **Source EIP.** Release the source's management EIP after the SMS migration if no longer needed.
- **Rollback.** Keep the source server and database available for rollback. Reconcile writes before redirecting traffic. The unchanged IP avoids application address changes.
- **Cleanup.** Once testing and any rollback window end, remove temporary transit IPs, private NAT gateways, peering connections and ECSs. Transit IPs and gateways incur hourly charges in this example.
