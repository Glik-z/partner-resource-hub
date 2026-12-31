---
title: Rapid Analysis of Hundreds of Millions of Receipts to Find Best-Selling Product Combinations
date: 2026-12-30
tags: [DWS, DataArts Studio, RDS, MySQL, Retail, Product Combination Analysis]
excerpt: Build an ODS/DWD/DWS layered warehouse with DataArts Studio + DWS to mine the best-selling product pairs per store from hundreds of millions of retail receipt records, outputting co-occurrence counts, support, and confidence for bundling and promotion decisions.
---

## Use Cases

For fast-moving consumer goods retailers, supermarkets, and general merchandise stores with large volumes of sales transactions, this solution identifies which products are most frequently purchased together by store, time, and category, supporting store promotion optimization, inventory replenishment forecasting, and new-product bundle recommendations.

The solution first cleans invalid receipt data, then filters complementary product combinations with high co-occurrence and high confidence using co-occurrence count, support, and confidence metrics. The result table includes business-friendly columns, so operations and procurement teams can filter combinations by store, time, or category without further processing.

## Solution Architecture

![Retail data flow from MySQL through the three DWS layers](./images/architecture.jpg)

RDS for MySQL persists the raw sales transactions, DataArts Studio handles data integration, SQL development, job orchestration, and daily scheduling, while DWS stores and computes the ODS, DWD, and DWS layers:

```text
RDS for MySQL (sales_detail)
  → DataArts Studio Data Integration
  → DWS ODS   (ods_sales_detail             raw transaction data)
  → DWS DWD   (dwd_retail_sales_detail_clean cleaned details, single-item receipts filtered out)
  → DWS DWS   (dws_product_combination_analysis product combination results)
  → BI reports / Operations analytics
```

Networking and security: create 1 VPC (default CIDR `10.1.0.0/16`), 1 subnet (`10.1.0.0/24`), and 1 security group. DWS, DataArts Studio, and RDS for MySQL communicate over the private network within the same VPC and security group. Create 1 DEW custom key as well.

Table design: the ODS and DWD detail tables are HASH-distributed by `flow_id`, and the result table is HASH-distributed by `org_code`; all use columnar storage. The primary key of the result table is `(org_code, product1, product2, analysis_date)`.

## Procedure

**Prerequisites**: register a Huawei account, activate Huawei Cloud, and complete real-name verification. The account must not be in arrears or frozen. For yearly/monthly subscriptions, ensure sufficient balance for automatic payment, or manually pay the "Pending Orders" in the Billing Center.

1. In the DEW console, create a custom key. Use a custom name and keep all other settings at their defaults.

2. Create VPC `bundle-demo-vpc` and security group `bundle-demo-security` (allow ping and open the ports required for DataArts Studio to connect to DWS), then purchase RDS for MySQL 8.0, DWS, and DataArts Studio Starter Edition, associating all of them with that VPC and security group.

3. Configure data sources: create DWS and MySQL connections in both the Data Integration and Data Development modules of DataArts Studio and run connectivity tests. For the MySQL data source in Data Integration, upload the `mysql-connector-java-5.1.48.jar` driver.

   ![Review the Data Integration connections](./images/数据集成-step01.png)

4. Prepare data: create the raw table `sales_detail` in MySQL (with `flow_id`, `org_code`, `product_code`, `price`, `quantity`, `amount`, `sale_time`) and load transaction data; in DWS, create sequence `sales_detail_id_seq` and the three tables for the ODS, DWD, and DWS layers.

5. Data integration: create an integration job that syncs `sales_detail` from MySQL to `ods_sales_detail` in DWS, and verify the field mapping.

   ![Create a table migration job](./images/数据集成-step02.png)

   ![Configure the source and destination tables](./images/数据集成-step03.png)

   ![Review the mapping for each column](./images/数据集成-step04.png)

   ![Check the data transfer results](./images/数据集成-step05.png)

6. Data development and scheduling: develop and submit two DWS SQL scripts — "Filter receipts with fewer than 2 products (DWD layer)" and "Analyze store-level product combinations (DWS layer)". Chain them in Job Development as Begin → DWD SQL → DWS SQL → Finish, run a test, and configure daily scheduling so results are written automatically to `dws_product_combination_analysis`.

   ![Edit and submit the receipt filter script](./images/数据开发-step01.png)

   ![Review the product combination script and query results](./images/数据开发-step02.png)

   ![Create a job in Job Development](./images/作业开发-step01.png)

   ![Set the job name and type](./images/作业开发-step02.png)

   ![Drag a DWS SQL node onto the canvas](./images/作业开发-step03.png)

   ![Select the SQL script for the node](./images/作业开发-step04.png)

   ![Connect Begin, filtering, combination analysis and Finish](./images/作业开发-step05.png)

   ![Set the daily schedule and recurrence](./images/作业开发-step06.png)

For all DDL statements, sample data, and data processing scripts, see [Demo DDL and Data Preparation Code (ZIP)](./files/terraform.zip) (`terraform/demo-sql.md`). For the complete step-by-step guide, see [Implementation Steps](https://support.huaweicloud.com/famr-internet/famr_03.html).

## Verification

1. In the DataArts Studio Operations and Scheduling view, confirm that the job ran successfully.

   ![Check job runs in Operations and Scheduling](./images/作业开发-step07.png)

2. Query the result table in DWS. The output should include store code, product A, product B, co-occurrence count, support %, confidence A→B, and confidence B→A, showing the Top 3 product combinations per store by co-occurrence count:

```sql
SELECT
    p.org_code AS "店铺编码",
    p.product1 AS "商品A",
    p.product2 AS "商品B",
    p.combination_count AS "共现次数",
    p.support_percentage AS "支持度%",
    p.confidence_product1_to_product2 AS "置信度A->B",
    p.confidence_product2_to_product1 AS "置信度B->A"
FROM dws_product_combination_analysis p
ORDER BY combination_count DESC;
```

Metric definitions: co-occurrence count is the number of orders containing both products; support is "orders containing both A and B / total orders for that store"; confidence A→B is "orders containing both A and B / orders containing A" (and vice versa for B→A).

**Sizing note**: the default demo cluster has 3 nodes of `dwsx2.h.2xlarge.4.c7` (24 vCPU / 96GB memory / 300GB hot data storage in total) and is intended for functional verification only. For production deployments, use at least 16 vCPU and 64GB per node with at least 3 nodes; run the `huawei-cloud-dws-spec-planner` skill first to plan the spec based on inbound data volume and daily increment.
