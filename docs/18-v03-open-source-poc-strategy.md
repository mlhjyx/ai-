# v0.3 开源项目 POC 与集成策略

更新时间：2026-06-22

## 1. 判断原则

我们不从零手搓通用基础设施，但也不能把多个开源项目拼成一个没有差异的工具站。

分级：

- A：直接使用，作为前端或基础库。
- B：优先 POC，满足条件后集成。
- C：参考或可选集成，不作为主系统核心。
- D：默认不集成，除非客户明确承担风险且有隔离方案。

## 2. 结论表

| 项目 | 领域 | 分级 | 建议 | 主要风险 |
| --- | --- | --- | --- | --- |
| Docling | 文档解析 | B | 优先 POC，用于产品手册、报价表、认证文件解析 | OCR/表格质量、模型依赖、私有部署资源 |
| Twenty | CRM | C | 参考对象模型和 CRM 体验，可做外部 CRM 集成对象 | AGPL/企业文件边界、不要替代主系统 |
| Chatwoot | 会话中枢 | C | 参考 inbox、conversation、assignment，可选集成 | 偏客服，不覆盖获客路径 |
| Mautic | 营销自动化 | C | 参考培育、分群、campaign，后期可接内容培育 | 偏 inbound，不解决客户发现和 Product DNA |
| Temporal | 工作流 | B | 后端 POC，用于长任务、人审等待、失败重试 | 运维复杂，早期可能过重 |
| React Flow / xyflow | 节点图 | A | 继续用于客户雷达、路径图、证据图 | 大图性能需聚合 |
| TanStack Table | 表格逻辑 | A | 继续用于客户、动作、审计列表 | 视觉层需自建 |
| Recharts | 图表 | A | 继续用于战役健康、路径效果、复盘 | 复杂 BI 需后端聚合或换图表库 |

## 3. 项目分析

### 3.1 Docling

官方定位是把多格式文档转换成适合生成式 AI 下游处理的结构化数据，并强调 PDF、DOCX、PPTX、XLSX、HTML、图片、OCR、表格和阅读顺序等能力。

用途：

- 产品手册解析。
- 报价表和规格表抽取。
- 认证文件和案例材料解析。
- 生成 Product DNA 的证据候选。

POC：

1. 准备 10 份典型资料：手册、目录、报价表、认证、扫描件。
2. 输出结构化 JSON 和 Markdown。
3. 人工评估字段召回率、表格准确率、引用定位和多语言效果。
4. 评估私有部署资源、模型文件、OCR 性能和失败重试。

边界：

- Docling 只做解析，不直接决定 Product DNA。
- Product DNA 抽取、证据判断和人审必须自研。

### 3.2 Twenty

Twenty 是开源 CRM，适合参考公司、联系人、机会、任务和对象配置体验。

用途：

- CRM 对象模型参考。
- 销售接管对象参考。
- 可作为外部 CRM 同步目标。

边界：

- 不作为主系统。
- 不替代 Lead Graph。
- 不让 CRM 逻辑反过来定义获客路径。

POC：

- 只做数据映射 POC：Account、Contact、Opportunity、Task。
- 不做深度二次开发，先确认 license、部署复杂度和同步成本。

### 3.3 Chatwoot

Chatwoot 是开源、自托管的客户支持与会话平台，适合参考统一 inbox 和会话分配。

用途：

- 回复中枢体验参考。
- 多渠道 conversation 模型参考。
- 团队分配和内部备注参考。

边界：

- Chatwoot 偏客服，不负责获客路径推荐。
- 回复分类、意向识别、接管包生成仍然自研。

POC：

- 评估 conversation import/export。
- 评估 webhook 和 assignment 能否接入本系统的 Action/Opportunity。

### 3.4 Mautic

Mautic 是成熟开源营销自动化项目，适合参考 campaign、分群、培育和触发器。

用途：

- 内容种草和长期培育参考。
- warm lead journey 参考。
- 表单、落地页和活动效果参考。

边界：

- 不承担冷启动客户发现。
- 不承担 Product DNA。
- 不承担客户匹配和证据链。

POC：

- 只在 Phase 3/5 评估内容培育流。
- 与 AiToEarn 的边界先于 Mautic 集成边界确定。

### 3.5 Temporal

Temporal 适合长时间、可重试、可恢复的业务工作流。官方文档强调 workflow execution、事件历史和在基础设施故障下持续运行。

用途：

- 文档解析。
- Product DNA 生成。
- 客户导入清洗。
- 匹配评分。
- 路径推荐。
- 人审等待。
- 回复分类。
- 复盘任务。

边界：

- v0.3 不接入。
- Phase 2 可以先用任务表或轻量队列。
- 当任务链路需要 durable execution、人审等待、失败恢复时进入 Temporal POC。

### 3.6 React Flow / xyflow

用途：

- 客户雷达。
- 路径图。
- 证据链。
- 关键人关系。

落地要求：

- 封装 `CustomerRadarGraph`、`RouteGraph`、`EvidenceGraph`。
- 业务层不要直接散落 React Flow API。
- 大规模数据必须先聚合：按国家、行业、客户温度、路径类型分层展开。

### 3.7 TanStack Table

用途：

- 客户列表。
- 动作队列。
- 回复列表。
- 机会列表。
- 审计日志。

落地要求：

- 只承担表格逻辑。
- 视觉层保持自定义设计系统。
- 正式版增加服务端分页、筛选和列配置。

### 3.8 Recharts

用途：

- 战役健康趋势。
- 路径效果。
- 回复和接管漏斗。
- 资料完整度变化。

落地要求：

- 前端只展示聚合结果。
- 原始指标计算放后端。
- 复杂 BI 不在主产品前台堆叠。

## 4. 高风险开源能力

默认不集成：

- LinkedIn 自动化。
- 大规模冷邮件群发。
- 未审计 scraping 工具。
- 需要托管客户账号的增长黑盒。
- 自建 SMTP 作为默认方案。

如果企业客户强烈要求，必须满足：

- 独立连接器进程。
- 默认关闭。
- 显式风险确认。
- 完整审计日志。
- 可按客户环境禁用。

## 5. POC 顺序

第一批：

1. Docling：决定 Product DNA 的资料解析底座。
2. PostgreSQL + JSONB + pgvector：决定 Lead Graph 最小数据底座。
3. React Flow / TanStack Table / Recharts：已在前端继续验证。

第二批：

1. Temporal：当任务链路变长后验证。
2. Chatwoot：验证回复中枢导入/接管。
3. Twenty：验证 CRM 同步对象。

第三批：

1. Mautic：验证内容培育。
2. 其他营销自动化或 journey 项目：只作为补充，不替代主系统。

## 6. License 和供应链要求

每个进入交付包的开源项目必须记录：

- license。
- 是否存在 enterprise-only 目录或商业条款。
- 是否允许商用、修改、再分发。
- 镜像来源和版本锁定。
- SBOM。
- CVE 监控。
- 升级策略。
- 数据出域和网络连接行为。

当前快速判断：

- Docling：MIT，模型和依赖需要单独审查。
- React Flow / xyflow：MIT。
- TanStack Table：MIT。
- Recharts：MIT。
- Temporal：MIT。
- Chatwoot：主体 MIT，但企业目录和第三方组件需单独审查。
- Twenty：主要为 AGPL，且存在企业许可文件边界，不能随意内嵌为闭源核心。
- Mautic：GPL 系列项目，生产集成前必须做 license 审查。

