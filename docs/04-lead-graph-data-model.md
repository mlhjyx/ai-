# Lead Graph 数据模型

更新时间：2026-06-22

## 1. 为什么需要 Lead Graph

普通 CRM 或表格只记录客户、联系人和跟进状态。AI 出海增长系统需要知道产品、客户、信号、渠道、动作和结果之间的关系，否则无法解释推荐，也无法持续优化。

Lead Graph 的目标：

- 解释为什么某个客户值得开发。
- 判断应该走哪条获客路径。
- 记录触达和互动结果。
- 支撑下一步动作推荐。
- 让内容互动、客户信号和销售结果回流。

## 2. 核心关系

```text
Product
-> Product DNA
-> Scenario
-> Country / Region
-> Industry
-> Account
-> Contact
-> Signal
-> Acquisition Route
-> Action
-> Conversation
-> Opportunity
-> Outcome
```

## 3. 核心对象

### 3.1 Product

字段：

- id
- name
- category
- description
- product_dna_version
- owner
- source_files
- status

### 3.2 ProductDNA

字段：

- id
- product_id
- version
- selling_points
- specs
- certifications
- target_customer_hypotheses
- scenarios
- objections
- evidence_items
- gaps
- confidence

### 3.3 Scenario

字段：

- id
- product_dna_id
- name
- industry
- buyer_pain
- value_proposition
- proof_required
- recommended_materials

### 3.4 Account

字段：

- id
- name
- website
- country
- city
- industry
- account_type
- size
- source
- source_url
- data_confidence
- status

### 3.5 Contact

字段：

- id
- account_id
- name
- title
- role_type
- seniority
- email
- phone
- linkedin_url
- whatsapp
- confidence
- source
- status

角色类型：

- Decision Maker。
- Influencer。
- Buyer。
- Technical Evaluator。
- Channel Partner。
- Operator。

### 3.6 Signal

字段：

- id
- account_id
- contact_id
- signal_type
- description
- source
- occurred_at
- relevance_score
- confidence

信号类型：

- Import Activity。
- Hiring。
- Website Update。
- New Product。
- Exhibition。
- Social Engagement。
- Funding。
- Expansion。
- Competitor Mention。
- Content Interaction。

### 3.7 MatchScore

字段：

- id
- product_id
- account_id
- score
- reasons
- evidence_items
- unknowns
- risk_flags
- created_at

评分维度：

- 产品适配。
- 国家/行业适配。
- 客户类型适配。
- 信号强度。
- 联系人可达性。
- 渠道可执行性。
- 风险。

### 3.8 AcquisitionRoute

字段：

- id
- account_id
- product_id
- route_type
- recommended_channel
- first_action
- required_materials
- human_review_required
- risk_level
- evidence

路径类型：

- Direct Outreach。
- Key Person Relationship。
- Content Nurture。
- Marketplace/Directory。
- Signal Trigger。
- Channel Partner。
- Data Completion。
- Hold/Observe。

### 3.9 Action

字段：

- id
- route_id
- action_type
- owner_type
- due_at
- status
- input_context
- output_material
- review_status
- result

动作类型：

- Enrich Account。
- Find Contact。
- Draft Email。
- Draft LinkedIn Message。
- Draft WhatsApp Message。
- Create Content Task。
- Send To CRM。
- Review Reply。
- Create Handoff Task。

### 3.10 Conversation

字段：

- id
- account_id
- contact_id
- channel
- messages
- intent
- sentiment
- next_step
- human_owner
- status

### 3.11 Opportunity

字段：

- id
- account_id
- product_id
- stage
- estimated_value
- needs
- objections
- quote_status
- sample_status
- meeting_status
- owner
- close_reason

## 4. 图谱如何驱动产品

### 4.1 客户推荐

系统查询：

- 产品适合哪些场景？
- 哪些国家/行业有相关客户？
- 哪些客户有信号？
- 哪些客户有可触达联系人？

输出：

- 客户列表。
- 推荐原因。
- 证据链。
- 不确定项。

### 4.2 路径推荐

系统查询：

- 客户类型是什么？
- 联系人是否完整？
- 是否有近期采购信号？
- 是否有内容互动？
- 渠道风险如何？

输出：

- 推荐获客路径。
- 下一步动作。
- 所需素材。
- 转人工条件。

### 4.3 素材生成

系统引用：

- Product DNA。
- Account 背景。
- Contact 角色。
- Signal。
- Acquisition Route。
- Conversation 历史。

输出：

- 客户专属素材。
- 渠道专属素材。
- 阶段专属素材。

### 4.4 复盘优化

系统记录：

- 哪类客户回复率高。
- 哪类信号转化高。
- 哪条路径有效。
- 哪些素材被人工大幅修改。
- 哪些产品资料缺口影响转化。

输出：

- Product DNA 优化建议。
- 路径策略优化。
- 行业模板优化。
- 客户评分调整。

## 5. 证据链规则

所有 AI 推荐必须带证据：

- 来源 URL 或文件。
- 引用的产品资料。
- 引用的客户信号。
- 推理类型：事实、推断、假设。
- 置信度。
- 更新时间。

示例：

```text
推荐该客户的原因：
1. 客户官网展示 pet retail wholesale，和产品场景匹配。
2. LinkedIn 上采购负责人最近发布新品扩充信息。
3. Product DNA 显示该产品适合北美宠物零售渠道。
4. 该客户有公开邮箱和 LinkedIn 联系人，渠道可达性高。

不确定项：
- 未确认其当前供应商。
- 未确认 MOQ 接受范围。
```

## 6. 数据边界

私有化部署下，Lead Graph 默认存放在企业实例：

- 客户名单。
- 联系人。
- 对话。
- 销售备注。
- 产品资料。
- 机会数据。

AI 中转站默认只接收必要上下文，并支持脱敏、关闭正文日志和企业配置保留策略。

## 7. 验收标准

Lead Graph 合格标准：

- 能表达产品到客户到动作到结果的关系。
- 任一客户推荐可追溯来源和原因。
- 任一路径推荐可解释。
- 回复和互动能回流影响客户状态。
- 可支持后续 CRM 同步和 AiToEarn 信号回流。
