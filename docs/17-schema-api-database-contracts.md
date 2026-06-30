# v0.3 Schema、API 与数据库契约

更新时间：2026-06-22

## 1. 文档目标

本文件把产品语言翻译成工程契约。v0.3 仍是原型阶段，但后续研发必须按这些对象推进，避免 mock 数据和真实后端脱节。

配套文件：

- OpenAPI 草案：[postman/specs/openapi.yaml](../postman/specs/openapi.yaml)
- 数据库草案：[database/schema.sql](../database/schema.sql)

## 2. 核心对象

```text
Tenant
User
Product
ProductMaterial
ProductDNA
Campaign
Account
Contact
Signal
Evidence
MatchScore
AcquisitionRoute
Action
Conversation
Reply
Opportunity
ReviewMetric
AuditLog
```

## 3. Product DNA Schema

```json
{
  "id": "pdna_01",
  "productId": "prod_01",
  "version": 4,
  "status": "approved",
  "completeness": 82,
  "basicInfo": {
    "name": "工业级智能仓储与连锁门店设备方案",
    "category": "industrial_equipment",
    "skuFamilies": ["warehouse", "retail_store"],
    "moq": "100 sets",
    "leadTime": "30-45 days",
    "priceBand": "mid",
    "certifications": ["CE", "RoHS"]
  },
  "sellingPoints": [
    {
      "title": "交付周期短",
      "evidenceIds": ["ev_01"],
      "confidence": 0.86
    }
  ],
  "targetCustomerHypotheses": [
    {
      "accountType": "system_integrator",
      "industries": ["smart_warehouse"],
      "countries": ["US", "CA"],
      "buyerRoles": ["VP Operations", "Procurement Manager"],
      "buyingTriggers": ["warehouse expansion", "labor cost pressure"],
      "confidence": 0.78
    }
  ],
  "scenarios": [
    {
      "name": "仓储自动化升级",
      "pain": "订单履约效率和人力成本压力",
      "valueProposition": "缩短分拣周期并降低人工依赖",
      "requiredProof": ["case_study", "certification", "delivery_record"]
    }
  ],
  "objections": [
    {
      "type": "certification",
      "replyStrategy": "先补认证文件，再进入报价前问题",
      "riskLevel": "medium"
    }
  ],
  "gaps": [
    {
      "type": "certification",
      "title": "缺少 UL 认证页",
      "severity": "high",
      "recommendedAction": "上传 UL 文件或标记为暂不适用"
    }
  ]
}
```

## 4. Lead Graph Schema

Account：

```json
{
  "id": "acc_01",
  "name": "NorthBridge Robotics",
  "website": "https://example.com",
  "country": "US",
  "industry": "smart_warehouse",
  "accountType": "system_integrator",
  "source": {
    "type": "public_web",
    "name": "company website",
    "authorization": "public_available",
    "collectedAt": "2026-06-22T08:00:00Z"
  },
  "dataConfidence": 0.82,
  "temperature": "hot",
  "stage": "ready_for_handoff"
}
```

Contact：

```json
{
  "id": "con_01",
  "accountId": "acc_01",
  "name": "Mia Carter",
  "title": "VP Operations",
  "roleType": "decision_maker",
  "seniority": "executive",
  "channels": [
    {
      "type": "linkedin",
      "value": "https://linkedin.com/in/example",
      "reachability": "manual_only",
      "confidence": 0.71
    }
  ],
  "status": "needs_review"
}
```

Signal：

```json
{
  "id": "sig_01",
  "accountId": "acc_01",
  "signalType": "hiring",
  "description": "正在招聘采购经理",
  "occurredAt": "2026-06-12T00:00:00Z",
  "relevanceScore": 0.84,
  "confidence": 0.76,
  "evidenceIds": ["ev_02"]
}
```

Evidence：

```json
{
  "id": "ev_01",
  "entityType": "account",
  "entityId": "acc_01",
  "sourceType": "public_web",
  "sourceTitle": "Autonomous Sorting System page",
  "sourceUri": "https://example.com/sorting",
  "claim": "客户官网新增自动分拣系统页面",
  "confidence": 0.88,
  "reviewStatus": "accepted"
}
```

## 5. 路径引擎契约

### 5.1 输入

```json
{
  "campaignId": "camp_01",
  "productDnaId": "pdna_01",
  "accountId": "acc_01",
  "constraints": {
    "riskTolerance": "medium",
    "allowedChannels": ["email_draft", "linkedin_manual", "content_task", "website_form"],
    "language": "en",
    "humanReviewRequired": true
  },
  "context": {
    "matchScore": 92,
    "signals": ["sig_01"],
    "missingMaterials": ["UL certification page"],
    "contactReadiness": "partial"
  }
}
```

### 5.2 输出

```json
{
  "routeId": "route_01",
  "routeType": "key_person",
  "score": 91,
  "temperature": "hot",
  "firstAction": {
    "type": "review_material",
    "title": "审核自动分拣场景产品介绍素材",
    "ownerRole": "sales_rep",
    "reviewRequired": true
  },
  "steps": [
    "补关键人",
    "审核素材",
    "LinkedIn 手动触达",
    "报价前问题",
    "销售接管"
  ],
  "requiredMaterials": ["UL 认证页", "自动分拣场景介绍"],
  "reasons": [
    {
      "text": "近期招聘采购经理，关键人路径可验证",
      "evidenceIds": ["ev_02"],
      "confidence": 0.78
    }
  ],
  "alternativeRoutes": ["content_nurture", "website_form"],
  "riskFlags": ["missing_ul_certification"],
  "handoffCondition": "positive_reply OR quote_request OR meeting_interest"
}
```

## 6. 动作状态机

| 状态 | 含义 | 可流转到 |
| --- | --- | --- |
| `draft` | 系统或人工创建草稿 | `pending_review`, `cancelled` |
| `pending_review` | 等待人工审核 | `approved`, `editing`, `rejected` |
| `editing` | 人工修改中 | `pending_review`, `cancelled` |
| `approved` | 已批准，可进入执行或创建任务 | `scheduled`, `in_progress`, `blocked` |
| `scheduled` | 已排期 | `in_progress`, `blocked`, `cancelled` |
| `in_progress` | 执行中或人工处理中 | `completed`, `failed`, `blocked` |
| `completed` | 已完成 | `reviewed`, `opportunity_created` |
| `failed` | 执行失败 | `editing`, `cancelled` |
| `blocked` | 缺资料、缺权限或高风险阻塞 | `editing`, `cancelled` |
| `rejected` | 审核驳回 | `editing`, `cancelled` |
| `reviewed` | 已进入复盘 | 无 |

前端展示可使用中文标签，但 API 和数据库使用英文状态。

## 7. API 草案范围

OpenAPI 草案覆盖：

- 产品资料上传和解析状态。
- Product DNA 查询和确认。
- 战役创建和查询。
- 客户池查询。
- 路径推荐。
- 动作状态更新。
- 回复处理和销售接管。
- 复盘指标查询。

它是 contract-first 草案，不代表后端代码已实现。

## 8. 数据库草案原则

数据库第一阶段采用 PostgreSQL：

- 主对象使用关系表。
- 复杂 AI 输出使用 `jsonb` 保留结构。
- Evidence 单独建表，所有推荐结果引用 evidence。
- 高风险动作写入 audit_log。
- 文档原件放对象存储，数据库只存 URI、hash 和解析状态。

暂不默认引入图数据库。Lead Graph 是业务关系模型，第一阶段可由关系表、索引和 JSONB 支撑。

