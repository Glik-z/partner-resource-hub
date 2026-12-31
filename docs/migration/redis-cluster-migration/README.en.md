---
title: Choose a Redis migration path to DCS or GeminiDB Redis
date: 2026-12-29
tags: [Redis, DCS, GeminiDB, DRS, DTS]
excerpt: Compare offline backups and live replication for primary/standby, proxy and sharded Redis deployments.
---

## When to use this guide

If writes can only pause briefly, choose a migration path based on the source location and target instance type before selecting a tool. The sources covered here are primary/standby, Proxy and sharded Cluster deployments running in a data center or on another cloud. The destinations are DCS Redis and GeminiDB Redis on Huawei Cloud.

Check whether the source runs outside Huawei Cloud, whether it permits replication commands such as `PSYNC`, and whether the destination uses primary/standby, Proxy or Cluster mode. The first two determine the replication options. The last determines whether the application must change its sharding behavior.

## Choose a migration tool

| Source | Target | Available methods in this example | Preferred method |
| --- | --- | --- | --- |
| Managed Redis on another cloud | DCS Redis | Offline backup or provider DTS replication | Provider DTS |
| Managed Redis on another cloud | GeminiDB Redis | Offline backup, online full transfer with DRS or provider DTS replication | Provider DTS |
| Self-managed in a data center or on a VM | DCS Redis | Offline backup, DCS replication or provider DTS | DCS migration task |
| Self-managed in a data center or on a VM | GeminiDB Redis | Offline backup, DCS replication or DRS full or full plus incremental migration | DCS migration task |

Confirm three constraints before provisioning.

- In the configuration described here, DCS supports inbound and outbound migration but cannot migrate out directly over the public internet. The Redis DRS path is inbound only.
- For a destination in a data center or another cloud, establish connectivity for the DCS task or deploy a reverse proxy on an intermediate host.
- Managed providers often block `PSYNC` and `SYNC`. If DCS and DRS cannot read changes, use the source provider's DTS service for continuous replication.

## Option 1. Restore a backup

If downtime is acceptable, stop writes, export an RDB or AOF file and import it at the destination. This method requires no replication commands.

Use the backup route when source-side transparent data encryption (TDE) prevents replication tools from reading the data. Confirm the target can import the exported format.

![Backup export, staging in OBS and import at the destination](./images/plan-01-backup-file.png)

#### Migration

1. Pause writes, export the source backup and download it locally.
2. Upload the backup to Huawei Cloud through OBS or another staging service.
3. Import it into DCS or GeminiDB. Switch the application endpoint after the import finishes, then resume writes.

#### Rollback

1. Pause writes to prevent divergence. Create a backup in the console and download it from OBS.
2. Import the backup into the original Redis instance using the provider's console.
3. Point the application back to the original Redis instance.

Allow time for export, upload and import. Larger files require a longer pause. Rehearse while writes continue to estimate each stage before booking the window.

## Option 2. Replicate to primary/standby or Proxy using provider DTS

To keep the source writable when it blocks `PSYNC`, use the source provider's DTS service to replicate to Huawei Cloud.

![DTS replication to a DCS primary/standby or Proxy instance over the internet or a dedicated connection](./images/plan-02-dts-master-proxy.png)

DTS continuously copies changes from instance A to DCS instance B while the application uses A. At cutover, point the application to ELB or B and retain the Nginx rollback route. Neither target type requires client-side sharding.

#### Migration

1. Create a DCS instance on Huawei Cloud.
2. In the public network example, provide access through an ELB with an EIP. Limit access to authorized migration endpoints.
3. Configure and start the DTS synchronization task in the source provider's console.

#### Rollback

1. Pause writes, create a backup in the Huawei Cloud Redis console and download it.
2. Import it into the source Redis instance.
3. Reconnect the application to the source.

## Option 3. Replicate to a sharded Cluster through a Proxy

For a Cluster target, first replicate to a Huawei Cloud Proxy instance through DTS. A DCS migration task then distributes the data to the Cluster instance.

![Two stages from DTS to Proxy and from Proxy to Cluster using DCS](./images/plan-03-dts-cluster.png)

DTS writes to one endpoint and DCS handles shards and slots. This avoids slot errors from direct DTS writes to Cluster. The extra transfer requires checking both stages for replication lag before cutover.

#### Migration

1. Create DCS Proxy instance B on Huawei Cloud.
2. Configure ELB with a public IP for B and restrict access to the approved source.
3. Start DTS replication from instance A to B.
4. Create DCS Cluster or GeminiDB instance C.
5. Start a DCS task to replicate from B to C.

#### Rollback

1. Prepare a reverse DCS migration task and an Nginx proxy to the original Redis instance. Replicate changes from the Huawei Cloud instance back to the original store through the proxy.
2. Pause writes and verify that both sides have caught up.
3. Switch the application back to the original provider's Redis instance.

## Option 4. Use DRS to migrate to GeminiDB Redis

For self-managed Redis in a data center, configure the source and destination endpoints of a DRS replication task. Provide connectivity through a public network, VPN or dedicated connection.

![Self-managed Redis replicating to GeminiDB Redis through DRS](./images/plan-04-drs-geminidb.png)

This DRS path handles inbound transfers from a data center or server room.

#### Migration

1. Create GeminiDB instance B on Huawei Cloud.
2. Create a DRS task to synchronize instance A to B.

#### Rollback

1. Configure reverse migration with DCS and an Nginx proxy to the original Redis server. Synchronize changes from the cloud instance back to the source.
2. Stop application writes and verify data consistency.
3. Reconnect the application to the original Redis instance.

## Configure the Nginx rollback proxy

Options 2 through 4 need a way to return traffic to the source if cutover fails. Run an Nginx `stream` proxy at the source or on an intermediate host, forwarding port 6379 to the original Redis endpoint.

```nginx
stream {
    upstream redis_backend {
        server <source-redis-address>:28314;
    }

    server {
        listen 6379;
        proxy_pass redis_backend;
        proxy_connect_timeout 5s;
    }
}
```

![Nginx stream proxy forwarding connections to the source Redis instance](./images/nginx-stream-proxy.png)

For rollback, change the application's connection address to the proxy. The Redis instance itself requires no change. Keep `proxy_connect_timeout` short so connections do not hang when the original server is unavailable.

## Verify and switch over

Run the following checks for every migration path.

| Check | Method | Expected result |
| --- | --- | --- |
| Key count | Run `DBSIZE` on both sides | Counts match or the application explains the difference |
| Sample keys | Compare types, TTLs and values for hot keys | Samples match |
| Eviction policy | Compare `maxmemory-policy` | Policies match |
| Replication lag | Monitor the replication delay | Lag stays at zero |
| Application access | Read and write on the target from a test instance | No errors and acceptable latency |

Pause writes, confirm replication has caught up and switch the application endpoint. Monitor error rates and latency. Keep the source read-only for several days before retiring it and the rollback proxy.

## Operational notes

- **Command support.** Run `redis-cli --bigkeys` and compare application commands with target version support. Check custom module commands as well as `KEYS` and `SCAN`.
- **Large and hot keys.** Large keys slow replication and increase cutover latency. Split them in advance where practical.
- **Client sharding.** Moving from Cluster to primary/standby or Proxy requires disabling cluster mode in the client. Schedule this application change before cutover.
- **Costs.** Both instances incur charges during replication. DTS and DRS tasks also accrue charges by size and duration. Release temporary resources after cutover and the rollback window.
