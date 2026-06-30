# 私有化部署与 AI 中转站架构

更新时间：2026-06-22

## 1. 架构定位

本项目不是公开会员 SaaS，也不是一企一定制项目。正确架构是：

> 标准产品 + 单企业私有实例 + 可配置连接器 + AI 中转站 + 可插拔子系统。

私有化指：

- 企业数据默认留在企业实例。
- 企业可控制模型调用、日志、权限和渠道授权。
- 系统可部署在客户服务器、客户私有云或我方托管专属云。

私有化不等于：

- 每家客户重写业务逻辑。
- 每家客户单独维护一套代码。
- 所有需求都变成项目制开发。

## 2. 总体架构

```mermaid
flowchart LR
    U["企业用户\n老板 / 销售 / 运营 / 管理者"] --> APP["AI 出海增长企业实例\n私有化部署"]
    IT["企业 IT / 安全 / 运维"] --> APP

    APP --> PDB["产品资料库\n文件 / 官网 / 目录 / 报价"]
    APP --> LDG["Lead Graph\n客户 / 联系人 / 信号 / 动作 / 机会"]
    APP --> JOB["任务队列\n解析 / 匹配 / 生成 / 同步 / 审计"]
    APP --> CONN["连接器\nEmail / CRM / 表格 / LinkedIn辅助 / WhatsApp"]
    APP --> AUDIT["审计与日志\n操作 / AI调用 / 渠道动作"]

    APP --> GWC["AI Gateway Client"]
    GWC --> GW["我方 AI 中转站\n模型路由 / 额度 / 审计 / 成本 / 脱敏"]
    GW --> M1["OpenAI / Claude / Gemini"]
    GW --> M2["国产模型 / 私有模型"]
    GW --> M3["new-api / one-api 类网关"]

    APP -. "内容任务 / 互动信号" .-> ATE["AiToEarn 子系统\n内容生成 / 社媒分发 / 互动回流"]
    ATE --> GWC
```

## 3. 系统边界

### 3.1 企业实例

负责：

- 产品资料和 Product DNA。
- 客户池和 Lead Graph。
- 客户匹配和获客路径。
- 销售素材、回复、接管、看板。
- 企业配置、权限、审计。
- 渠道连接器。

默认存储：

- 产品资料。
- 客户名单。
- 联系人。
- 对话。
- 销售备注。
- 机会。
- 操作日志。

### 3.2 AI 中转站

负责：

- 模型供应商接入。
- 模型路由。
- 企业额度。
- 成本统计。
- 调用审计。
- 敏感字段脱敏。
- 模型降级。
- 安全策略。

原则：

- 业务系统只依赖 AI Gateway Client。
- 企业实例不散落模型密钥。
- 中转站可阶段性复用 new-api/one-api 类网关，后续自研增强。
- 默认不保存完整正文日志，除非企业显式开启脱敏审计。

### 3.3 连接器

首批：

- CSV/Excel。
- Gmail/Outlook 草稿。
- 飞书表格/多维表格。
- CRM 导入导出。

后续：

- WhatsApp Business。
- LinkedIn 合规辅助。
- HubSpot/Pipedrive/Salesforce。
- 海关数据源。
- B2B 平台数据源。
- AiToEarn。

### 3.4 AiToEarn

AiToEarn 是内容营销和社媒分发子系统，不是获客主系统。

负责：

- 内容生成。
- 多平台发布。
- 互动采集。
- 内容任务执行。
- 素材管理。

回流：

- 浏览。
- 点赞。
- 评论。
- 私信。
- 关注。
- 点击。
- 留资。

这些回流变成 Lead Graph 的 Signal。

## 4. 部署形态

### 4.1 Phase 1: 本地/单机演示

用途：

- 内部研发。
- 原型演示。
- 小范围设计伙伴试用。

组件：

- Web 前端。
- API 服务。
- 本地数据库。
- 模拟队列。
- 本地文件存储。
- AI Gateway Client 配置。

### 4.2 Phase 2: Docker Compose 单企业实例

用途：

- 首批企业试点。
- 私有化基础版本。

组件：

- Frontend。
- API。
- Worker。
- PostgreSQL。
- Redis。
- MinIO/RustFS 可选。
- Nginx/Traefik。
- AI Gateway Client。
- Admin 初始化。

### 4.3 Phase 3: 企业专属云

用途：

- 中型客户。
- 需要公网访问但数据隔离。

组件：

- 独立 VPC。
- 独立数据库。
- 独立对象存储。
- TLS 和域名。
- 备份。
- 监控。
- 日志采集。

### 4.4 Phase 4: Kubernetes / 私有云

用途：

- 大型企业。
- 有 IT、安全、合规要求。

组件：

- Helm Chart。
- Secret 管理。
- Ingress。
- Worker 横向扩展。
- 企业 SSO。
- 审计采集。
- 备份和灾备。

## 5. 数据边界

默认留在企业实例：

- 产品资料。
- 客户名单。
- 联系人。
- 对话记录。
- 销售备注。
- 机会数据。
- 渠道凭据。

可进入 AI 中转站的最小上下文：

- 当前任务所需片段。
- 脱敏后的客户背景。
- 脱敏后的产品片段。
- Prompt 模板 ID。
- 模型参数。

中转站默认记录：

- 企业 ID。
- 模型。
- token 用量。
- 时间。
- 任务类型。
- 状态码。
- 成本。

正文日志：

- 默认关闭。
- 可配置脱敏后开启。
- 可配置保留时间。
- 可按企业导出审计。

## 6. 权限模型

角色：

- Owner。
- Admin。
- Sales Manager。
- Sales Rep。
- Marketing/Content。
- IT/Security。
- Read-only Auditor。

权限域：

- 产品资料。
- 客户数据。
- 销售素材。
- 渠道授权。
- AI 配置。
- 审计日志。
- 部署配置。

## 7. 审计范围

必须审计：

- 用户登录。
- 产品资料上传和删除。
- Product DNA 人工修改。
- 客户导入和导出。
- AI 调用。
- 渠道授权。
- 外发草稿创建。
- 人审批准。
- 销售接管。
- 管理员配置变更。

## 8. AI Gateway Client 接口

建议抽象：

- `parseProductMaterial`
- `generateProductDNA`
- `generateICP`
- `scoreAccount`
- `summarizeAccount`
- `recommendAcquisitionRoute`
- `generateSalesMaterials`
- `classifyReply`
- `recommendNextAction`
- `generateReviewReport`

业务系统不得直接依赖具体模型供应商。

## 9. 安全策略

- API key 加密存储。
- 渠道 OAuth token 加密存储。
- 支持客户自有模型密钥。
- 支持我方托管模型密钥。
- 支持字段级脱敏。
- 支持数据导出和删除。
- 支持黑名单和退订。
- 高风险自动化默认关闭。

## 10. 运维能力

Sell-ready 前必须具备：

- 一键初始化。
- 健康检查。
- 备份和恢复。
- 日志查看。
- AI 调用成本统计。
- 队列状态。
- 失败任务重试。
- 版本升级脚本。
- 管理员重置流程。

## 11. 开源组件治理

如果集成开源组件，必须具备：

- license 审查。
- 版本锁定。
- SBOM。
- 漏洞监控。
- 升级策略。
- 网络和权限隔离。
- 密钥和凭据访问边界。
- 企业交付时的组件清单。

原则：

- 核心业务判断不依赖未审计开源项目。
- 高风险渠道自动化组件默认关闭。
- AI Gateway、文档解析、trace/eval、工作流等底座组件可 POC 后纳入。
- 具体候选项目见 [缺口审查与开源项目策略](./10-gap-review-and-open-source-strategy.md)。

## 12. 架构决策

### ADR-001: 不做公开会员 SaaS 作为主形态

原因：

- 客户名单、产品资料、邮箱账号和销售对话敏感。
- 企业更关注数据边界和可控性。
- 私有化部署更适合高客单价交付。

结论：

- 首版不做个人订阅计费后台。
- 数据模型以单企业实例优先。

### ADR-002: 私有化不是一企一定制

原因：

- 一企一定制会导致研发不可规模化。
- 产品应沉淀行业模板、连接器和配置能力。

结论：

- 标准产品代码统一。
- 客户差异通过配置、模板、连接器和实施服务解决。

### ADR-003: AI 调用必须通过中转站抽象

原因：

- 后续需要统一成本、额度、审计、模型策略。
- AiToEarn 和获客系统都需要模型能力。

结论：

- 所有 AI 调用走 AI Gateway Client。
- 中转站实现可逐步演进。

### ADR-004: 渠道自动化必须可控

原因：

- LinkedIn、WhatsApp、邮箱自动化存在平台和账号风险。

结论：

- 默认草稿、人审、提醒和审计。
- 自动发送进入后续受控能力，不作为首批承诺。

### ADR-005: 开源项目只补通用能力，不替代核心引擎

原因：

- 获客系统的差异化来自 Product DNA、Lead Graph 和获客路径编排。
- 通用开源项目很难理解出海企业产品资料和客户路径。
- 未审计项目可能带来 license、安全、供应链和合规风险。

结论：

- 文档解析、AI Gateway、trace/eval、工作流、CRM/收件箱/营销自动化可借鉴或集成。
- Product DNA、Lead Graph、Acquisition Route Engine 必须自研。
