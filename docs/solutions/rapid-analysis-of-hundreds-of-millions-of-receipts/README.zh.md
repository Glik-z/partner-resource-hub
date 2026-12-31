---
title: 亿条小票快速分析最畅销产品组合
date: 2026-12-30
tags: [DWS, DataArts Studio, RDS, MySQL, 零售, 商品组合分析]
excerpt: 基于 DataArts Studio + DWS 构建 ODS/DWD/DWS 分层数仓，从亿条零售小票流水中挖掘各门店最畅销的两两商品组合，输出共现次数、支持度与置信度，支撑捆绑销售与促销选品。
---

## 适用场景

适用于快销零售、综合商超、生活百货等拥有大量销售流水的企业，需要在门店、时间、品类等维度上分析哪些商品最常被一起购买，用于门店促销优化、库存补货预测和新品组合推荐。

方案先清洗无效小票数据，再通过共现次数、支持度、置信度等指标筛选高共现、高置信的互补型商品组合。结果表内置业务友好字段，运营与采购人员无需二次加工即可按门店、时间、品类筛选组合。

## 方案架构

![零售流水从 MySQL 到 DWS 三层数仓的处理架构](./images/architecture.jpg)

以 RDS for MySQL 持久化原始销售流水，由 DataArts Studio 完成数据集成、SQL 开发、作业编排与每日调度，DWS 承载 ODS、DWD、DWS 三层数据的存储与大规模计算：

```text
RDS for MySQL (sales_detail)
  → DataArts Studio 数据集成
  → DWS ODS   (ods_sales_detail            流水原始数据)
  → DWS DWD   (dwd_retail_sales_detail_clean 清洗后明细，过滤单品小票)
  → DWS DWS   (dws_product_combination_analysis 商品组合分析结果)
  → BI 报表 / 运营分析
```

VPC 与安全防护：创建 1 个 VPC（默认网段 `10.1.0.0/16`）、1 个子网（`10.1.0.0/24`）、1 个安全组，DWS、DataArts Studio、RDS for MySQL 处于同一 VPC 与安全组内内网互通；另创建 1 个 DEW 自定义密钥。

表结构要点：ODS 与 DWD 明细表按 `flow_id` 做 HASH 分布，结果表按 `org_code` 做 HASH 分布，均采用列式存储；结果表主键为 `(org_code, product1, product2, analysis_date)`。

## 操作步骤

**前置条件**：注册华为账号并开通华为云、完成实名认证，账号不能处于欠费或冻结状态；选择包年包月时确保余额充足以自动支付，或到费用中心手动完成「待支付订单」支付。

1. 进入密码安全中心控制台创建 DEW 自定义密钥，名称自定义，其余保持默认。

2. 依次创建 VPC `bundle-demo-vpc` 与安全组 `bundle-demo-security`（允许 ping 并放通 DataArts Studio 与 DWS 连接端口），再购买 RDS for MySQL 8.0、DWS 和 DataArts Studio 初级版，均关联该 VPC 与安全组。

3. 配置数据源：在 DataArts Studio 的数据集成与数据开发模块分别新建 DWS 与 MySQL 数据连接并执行连通性测试；其中数据集成的 MySQL 数据源需上传 `mysql-connector-java-5.1.48.jar` 驱动。

   ![检查数据集成连接列表](./images/数据集成-step01.png)

4. 准备数据：在 MySQL 中创建原始表 `sales_detail`（字段含 `flow_id`、`org_code`、`product_code`、`price`、`quantity`、`amount`、`sale_time`）并导入流水数据；在 DWS 中创建序列 `sales_detail_id_seq` 及 ODS、DWD、DWS 三张表。

5. 数据集成：新建集成作业，将 MySQL 的 `sales_detail` 同步至 DWS 的 `ods_sales_detail`，核对字段映射。

   ![在表文件迁移中新建作业](./images/数据集成-step02.png)

   ![配置源表与目标表](./images/数据集成-step03.png)

   ![逐列确认字段映射](./images/数据集成-step04.png)

   ![核对数据集成任务运行结果](./images/数据集成-step05.png)

6. 数据开发与调度：开发并提交两段 DWS SQL 脚本——「DWD层过滤商品数量小于2的小票」「DWS层门店维度分析商品组合」，在作业开发中以 Begin → DWD SQL → DWS SQL → Finish 串联，测试运行后配置每日调度，结果自动写入 `dws_product_combination_analysis`。

   ![编辑并提交小票过滤脚本](./images/数据开发-step01.png)

   ![核对商品组合分析脚本与执行结果](./images/数据开发-step02.png)

   ![在作业开发中新建作业](./images/作业开发-step01.png)

   ![配置作业名称与类型](./images/作业开发-step02.png)

   ![将 DWS SQL 节点拖入画布](./images/作业开发-step03.png)

   ![选择节点对应的 SQL 脚本](./images/作业开发-step04.png)

   ![依次连接开始、过滤、组合分析及结束节点](./images/作业开发-step05.png)

   ![配置每日调度时间和周期](./images/作业开发-step06.png)

全部建表语句、示例数据与数据加工脚本见 [Demo 建表与数据准备代码 (ZIP)](./files/terraform.zip) (`terraform/demo-sql.md`)；完整分步操作见[实施步骤](https://support.huaweicloud.com/famr-internet/famr_03.html)。

## 验证结果

1. 在 DataArts Studio「运维调度」界面确认作业执行成功。

   ![在运维调度中检查作业执行状态](./images/作业开发-step07.png)

2. 在 DWS 查询分析结果表，输出应包含店铺编码、商品 A、商品 B、共现次数、支持度%、置信度 A→B、置信度 B→A 等字段，每个门店取共现次数 Top 3 的商品组合：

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

指标口径：共现次数为两商品同时出现的订单数；支持度为「同时买 A 和 B 的订单数 / 该门店总订单数」；置信度 A→B 为「同时买 A 和 B 的订单数 / 买了 A 的订单数」，B→A 同理。

**规格提示**：默认演示集群为 3 节点 `dwsx2.h.2xlarge.4.c7`（合计 24 vCPU / 96GB 内存 / 300GB 热数据存储），仅适合功能验证。生产部署时单生产节点建议 ≥16 vCPU、≥64GB、节点数 ≥3，可先用 `huawei-cloud-dws-spec-planner` 技能按入仓数据量与日增数据量完成规格规划。
