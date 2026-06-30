# 技术架构与开源选型

更新时间：2026-06-22

## 1. 文档目标

本文件定义 AI 出海增长系统的真实工程架构和开源选型策略。目标是：

- 不从零手搓通用基础能力。
- 不把开源项目拼成没有差异的工具站。
- 明确哪些能力可集成，哪些能力必须自研。
- 保持客户前台产品与底层 AI API 能力边界清晰。

## 2. 总体架构原则

产品形态：

- 标准化企业产品。
- 可配置。
- 可交付。
- 支持企业级部署和审计。
- 前台面向老板、销售主管、业务员、内容运营。
- 底层 AI API 能力由我方提供，不作为前台业务模块展示。

核心原则：

- 前台讲业务，不讲基础设施。
- 后台讲审计、权限、连接、状态，不讲炫技。
- 核心差异能力自研。
- 通用底座优先集成成熟开源项目。
- 高风险自动化默认关闭，人审优先。

## 3. 分层架构

```text
前端应用层
  增长作战台 / 产品资料 / 客户雷达 / 今日动作 / 回复中枢 / 机会接管 / 复盘分析

业务服务层
  Product DNA 服务
  Lead Graph 服务
  客户匹配服务
  获客路径引擎
  动作编排服务
  回复分类服务
  销售接管服务
  复盘分析服务

AI 编排层
  Prompt 模板
  结构化输出校验
  模型调用适配
  脱敏和最小上下文
  失败重试

数据与任务层
  PostgreSQL
  向量检索
  对象存储
  任务队列/工作流
  审计日志

连接器层
  文档解析
  CRM/会话/营销系统
  邮件/社媒/内容系统
  AiToEarn 子系统
```

## 4. 必须自研的核心能力

这些能力是产品护城河，不建议直接套开源项目：

### 4.1 Product DNA Schema

自研原因：

- 它定义企业“卖什么”的结构化理解。
- 它决定后续 ICP、客户匹配、路径推荐和素材生成。
- 通用 RAG 或 CRM 项目无法提供适合外贸获客的产品理解结构。

### 4.2 Lead Graph

自研原因：

- 它不是普通 CRM 客户表。
- 它连接产品、场景、国家、行业、客户、联系人、信号、动作、结果和证据。
- 它决定系统是否能解释“为什么这个客户值得开发”。

### 4.3 获客路径引擎

自研原因：

- 这是与普通 AI 开发信工具的核心差异。
- 路径不等于邮件，而是补资料、找关键人、内容种草、手动触达、回复处理和接管的组合。
- 路径必须能解释、可审批、可复盘。

### 4.4 证据链和人审机制

自研原因：

- 企业用户需要知道 AI 判断来自哪里。
- 所有高风险动作必须可追溯、可拒绝、可复盘。
- 这是合规和可信度基础。

### 4.5 Sell-ready 交付标准

自研原因：

- 我们不是卖 demo。
- 必须有标准验收、部署、回滚、运维、权限、审计和培训体系。

## 5. 前端选型

### 5.1 当前原型栈

已使用：

- React + Vite。
- `@xyflow/react`。
- `recharts`。
- `@tanstack/react-table`。
- `lucide-react`。

### 5.2 React Flow / xyflow

用途：

- 客户雷达。
- 获客路径图。
- 证据链图谱。
- 路径编排器。

选择原因：

- 官方定位是用于 React/Svelte 的节点式 UI 和交互图。
- 可定制节点、边、控制器和交互。
- 适合把客户、联系人、证据和路径做成可点击对象。

来源：

- [React Flow API Reference](https://reactflow.dev/api-reference)
- [xyflow 官网](https://xyflow.com/)
- [xyflow GitHub](https://github.com/xyflow/xyflow)

风险：

- 大规模节点性能需要虚拟化或聚合策略。
- 地理地图不是它的强项，如需真实地图可后续叠加地图组件。

结论：

- v0.2 继续使用。
- 正式版封装 `CustomerRadarGraph` 和 `RouteGraph`，避免业务层直接依赖库 API。

### 5.3 Recharts

用途：

- 战役健康。
- 路径效果。
- 回复趋势。
- 客户来源效果。
- Product DNA 完整度变化。

选择原因：

- 官方定位为基于 React 组件构建图表。
- 基于 SVG，适合 dashboard。
- API 简洁，原型和正式版都容易维护。

来源：

- [Recharts 文档](https://recharts.github.io/en-US/)
- [Recharts GitHub](https://github.com/recharts/recharts)

风险：

- 复杂 BI 场景不如 ECharts/Superset。
- 超大数据量需要后端聚合。

结论：

- v0.2 和 v1 继续使用。
- 如果后续需要复杂地图、桑基、关系网络，再评估 ECharts。

### 5.4 TanStack Table

用途：

- 客户列表。
- 今日动作队列。
- 回复列表。
- 机会列表。
- 审计日志。

选择原因：

- 官方定位为 headless table/datagrid。
- 不绑定 UI 样式，适合我们的自定义企业界面。
- 支持排序、过滤、分页、分组等核心表格逻辑。

来源：

- [TanStack Table Docs](https://tanstack.com/table/latest/docs/introduction)
- [TanStack Table React Docs](https://tanstack.com/table/v8/docs/framework/react/react-table)
- [TanStack Table GitHub](https://github.com/tanstack/table)

风险：

- 需要自己实现视觉层。
- 对简单列表会显得偏重。

结论：

- v0.2 开始用于客户列表视图。

### 5.5 图标和组件

当前：

- `lucide-react` 作为统一图标库。

后续：

- 可参考 shadcn/ui 的组件组织方式，但不照搬视觉。
- 保持 6-8px radius、克制阴影、企业级密度。

## 6. 文档解析选型

### 6.1 Docling

用途：

- PDF。
- DOCX。
- PPTX。
- HTML。
- 表格、版面、阅读顺序、OCR 等文档结构化能力。

选择原因：

- Docling 官方定位是把复杂文档转换成适合生成式 AI 下游处理的结构化数据。
- 对产品手册、认证文件、报价表、目录等材料有较好适配空间。

来源：

- [Docling GitHub](https://github.com/docling-project/docling)
- [Docling 文档](https://docling-project.github.io/docling/)
- [Docling 官网](https://www.docling.ai/)

风险：

- 中文/多语言复杂表格和扫描件需要实际评测。
- 企业私有部署时要关注模型依赖、CPU/GPU、OCR 性能。

结论：

- 首选进入 POC。
- 不直接把 Docling 输出当 Product DNA，必须经过我们自研的 Product DNA 结构化抽取和审核流程。

### 6.2 Unstructured / RAGFlow

用途：

- 作为补充评估对象。
- 文档解析和 RAG 管线参考。

结论：

- 不在 v0.2 原型接入。
- 后端 POC 阶段与 Docling 做对比。

## 7. CRM 和销售接管选型

### 7.1 Twenty

用途：

- CRM 数据模型参考。
- 联系人、公司、机会、任务等对象的实现参考。
- 后续可能作为外部 CRM 集成对象或可选内置 CRM 基座。

来源：

- [Twenty GitHub](https://github.com/twentyhq/twenty)
- [Twenty 官网](https://twenty.com/)

判断：

- Twenty 定位现代开源 CRM，适合参考对象模型和体验。
- 但我们的核心不是 CRM，而是获客路径和产品资料驱动，所以不能把 Twenty 当主系统替代品。

结论：

- 参考/可选集成，不作为 v0.2 原型基础。

### 7.2 Chatwoot

用途：

- 回复中枢。
- 多渠道会话。
- 客服/销售对话接管参考。

来源：

- [Chatwoot GitHub](https://github.com/chatwoot/chatwoot)
- [Chatwoot 官网](https://www.chatwoot.com/)
- [Chatwoot Developer Docs](https://developers.chatwoot.com/introduction)

判断：

- Chatwoot 强在会话和支持场景。
- 我们的回复中枢可借鉴其 conversation/inbox 模式。
- 但 B2B 出海获客还需要 Lead Graph、路径和证据链，不可直接替代。

结论：

- 作为会话模块参考或未来集成对象。

### 7.3 Mautic

用途：

- 内容培育。
- 营销自动化。
- 线索分群和活动参考。

来源：

- [Mautic GitHub](https://github.com/mautic/mautic)
- [Mautic 官网](https://mautic.org/)

判断：

- Mautic 是成熟开源营销自动化项目。
- 适合参考内容培育、分群、campaign、触发器。
- 不适合直接作为获客主系统，因为它不是产品资料驱动的 B2B 出海客户匹配系统。

结论：

- 参考/集成候选，不作为核心。

## 8. 工作流和任务编排

### 8.1 Temporal

用途：

- 文档解析任务。
- 客户匹配任务。
- 路径生成任务。
- 人审等待。
- 回复分类。
- 接管任务。
- 失败重试和恢复。

选择原因：

- Temporal 官方定位为构建可靠应用的开源平台。
- 它强调 durable execution，适合长流程、可重试、可恢复任务。

来源：

- [Temporal Docs](https://docs.temporal.io/)
- [Temporal GitHub](https://github.com/temporalio/temporal)
- [Temporal Workflow Docs](https://docs.temporal.io/workflows)

风险：

- 运维复杂度高于轻量队列。
- 早期版本可能过重。

结论：

- v0.2 不接。
- 后端 POC 阶段在 Temporal 和轻量队列之间评估。
- 如果要做可审计的长链路任务，Temporal 是强候选。

## 9. 数据层选型

建议：

- PostgreSQL 作为主库。
- `pgvector` 或 Qdrant 做向量检索。
- 对象存储使用 MinIO/RustFS 评估。
- Redis 用于缓存、短任务和限流。

数据对象：

- Product。
- ProductDNA。
- ProductMaterial。
- Account。
- Contact。
- Signal。
- Evidence。
- AcquisitionRoute。
- Action。
- Conversation。
- Opportunity。
- ReviewMetric。

核心原则：

- Lead Graph 是业务模型，不等于图数据库必须先上。
- 第一阶段可以用 PostgreSQL 关系模型 + JSONB + 向量检索。
- 等关系查询和路径推理复杂到一定程度，再评估 Neo4j/Apache AGE 等图数据库。

## 10. AI 能力接入边界

前台：

- 不展示 `AI 中转站`。
- 不展示模型路由。
- 不展示 API endpoint。
- 只展示能力状态、审核状态、结果和证据。

后端：

- 通过我方底层 AI API 能力调用模型。
- 记录审计。
- 控制最小上下文。
- 支持脱敏。
- 支持失败重试。

工程原则：

- 前台调用业务 API。
- 业务 API 调用 AI 编排层。
- AI 编排层调用底层 AI API。
- 底层 AI API 是独立系统，不被客户前台感知。

## 11. 推荐正式技术栈

### 前端

- React。
- Vite 或 Next.js，正式产品按路由、部署和 SSR 需求决定。
- TypeScript。
- Tailwind 或 CSS Modules，需形成设计 token。
- React Flow。
- Recharts。
- TanStack Table。

### 后端

- Node.js/NestJS 或 Python/FastAPI 二选一。
- 若团队 AI/Python 能力更强，AI 编排服务可用 Python。
- 若产品后台和权限复杂，主业务服务建议 TypeScript。

### 数据

- PostgreSQL。
- Redis。
- pgvector/Qdrant。
- MinIO/RustFS。

### 工作流

- 早期：BullMQ/Redis Queue 或自研轻量任务表。
- 中后期：Temporal。

### 可观测和审计

- OpenTelemetry。
- Prometheus/Grafana 或等价方案。
- Langfuse 可评估用于 LLM 调用观测。
- 所有高风险业务动作写入审计日志。

## 12. 开源项目使用分级

### A 类：可直接用

- React Flow。
- Recharts。
- TanStack Table。
- Lucide。
- PostgreSQL。
- Redis。

### B 类：POC 后用

- Docling。
- pgvector/Qdrant。
- MinIO/RustFS。
- Langfuse。
- Temporal。

### C 类：参考或集成

- Twenty。
- Chatwoot。
- Mautic。
- n8n/Activepieces/Windmill。

### D 类：默认不集成

- LinkedIn 自动化工具。
- 冷邮件群发工具。
- 未审计爬虫项目。
- 需要接管客户账号、风险不透明的增长黑盒。

## 13. 下一步工程动作

v0.2 原型：

- 引入客户列表视图。
- 引入任务状态机。
- 强化 Product DNA 工作流。
- 强化路径解释。

后端 POC：

- Docling 解析 3 类资料：产品手册、报价表、认证文件。
- Product DNA JSON Schema。
- Lead Graph 最小表结构。
- 客户匹配评分接口。
- 路径推荐接口。

工程化：

- 原型从单文件拆分为 `components/`、`views/`、`data/`。
- 引入 TypeScript。
- 建立 API contract。
- 设计数据库 migration。
- 建立测试和截图 QA 流程。
