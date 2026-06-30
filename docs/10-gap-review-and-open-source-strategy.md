# 缺口审查与开源项目策略

更新时间：2026-06-22

## 1. 文档目的

本文件回答两个问题：

1. 当前产品蓝图还有哪些能力缺口？
2. 哪些开源项目值得借鉴、集成或规避？

原则：

- 核心差异自研。
- 通用底座优先借鉴或集成。
- 合规高风险能力谨慎接入。
- 不把多个开源项目拼装成主产品。

## 2. 必须自研的核心能力

以下能力是产品护城河，不应外包给通用开源系统：

1. Product DNA schema
   - 把产品手册、官网、目录、报价表、认证和案例变成可计算产品知识。

2. Lead Graph
   - 表达产品、场景、国家、行业、客户、联系人、信号、动作、结果之间的关系。

3. Acquisition Route Engine
   - 判断一个客户应该走直接触达、关键人关系、内容种草、平台/市场、信号触发、渠道伙伴或补数据路径。

4. Evidence Chain
   - 给客户推荐、路径推荐、素材生成和回复分类提供来源、推理类型和置信度。

5. Sell-ready 交付标准
   - 把产品做成可部署、可审计、可运维、可交付的企业级系统。

## 3. 当前缺口审查

### 3.1 数据来源合法性和授权

缺口：

- 尚未细化数据来源授权、可使用范围、可触达状态和数据保留策略。

需要补：

- Data Source Registry。
- 来源授权状态。
- 可触达/不可触达标记。
- 数据删除和导出。
- 数据来源审计。

### 3.2 邮件送达率和域名信誉

缺口：

- 已提到合规检查，但未细化域名认证、退信、投诉、预热、发送频率、黑名单。

需要补：

- SPF/DKIM/DMARC 检查。
- bounce/complaint tracking。
- unsubscribe。
- suppression list。
- sending limit。
- domain warmup status。

### 3.3 多源客户去重和实体识别

缺口：

- Lead Graph 设计了对象，但未细化多源合并规则。

需要补：

- Account Identity Resolution。
- Contact Identity Resolution。
- domain/company name/legal name/social profile 匹配。
- merge audit。

### 3.4 客户生命周期培育

缺口：

- 已有冷/温/热客户，但需要和内容、跟进、销售阶段形成统一 lifecycle。

需要补：

- Nurture Pool。
- Long-term Follow-up。
- Reactivation。
- Lost reason。
- Recycle rules。

### 3.5 AI 质量评测

缺口：

- 需要把 Product DNA、客户匹配、路径推荐、素材生成、回复分类做成可评测任务。

需要补：

- Gold dataset。
- Human review rubric。
- prompt version。
- regression eval。
- hallucination rate。
- source-groundedness score。

### 3.6 交付运维控制台

缺口：

- 已定义运维能力，但未作为独立产品面设计。

需要补：

- deployment health。
- queue status。
- AI cost。
- connector health。
- failed job retry。
- backup status。
- license/entitlement。

### 3.7 开源供应链治理

缺口：

- 如果集成多个开源项目，必须管理 license、安全、版本、漏洞和升级策略。

需要补：

- Open-source review checklist。
- SBOM。
- license scan。
- version pinning。
- vulnerability monitoring。
- network isolation。

## 4. 开源项目分层策略

### 4.1 可直接评估集成的底座项目

| 类别 | 项目 | 用途 | 建议 |
| --- | --- | --- | --- |
| 文档解析 | Docling | PDF/DOCX/PPT/表格解析 | 优先 POC |
| 文档解析 | Unstructured | 多格式文档预处理 | 作为备选或补充 |
| 文档/RAG | RAGFlow | 文档理解、引用、知识库 | 可参考或局部集成 |
| AI Gateway | LiteLLM | 多模型统一网关 | 可 POC，需安全审查 |
| LLMOps | Langfuse | prompt、trace、eval、成本 | 强烈建议集成或借鉴 |
| 向量检索 | pgvector | Postgres 内向量检索 | 早期优先 |
| 向量检索 | Qdrant | 高性能向量库 | 数据规模变大后评估 |
| 对象存储 | MinIO/RustFS | 私有化文件存储 | 评估 license 和运维后选型 |
| 身份权限 | Keycloak | 企业 SSO/IAM | 中大型客户阶段评估 |
| 工作流 | Temporal | 长任务和可靠执行 | 核心任务多后引入 |

### 4.2 可借鉴但不应作为主系统的项目

| 类别 | 项目 | 可借鉴点 | 不直接作为主系统原因 |
| --- | --- | --- | --- |
| CRM | Twenty | 现代 CRM 对象模型和 UI | 我们不是通用 CRM |
| CRM | EspoCRM/SuiteCRM | 成熟销售对象和权限 | 过重，定制成本高 |
| 统一收件箱 | Chatwoot | 多渠道会话管理 | 偏客服，不是获客路径引擎 |
| 营销自动化 | Mautic | lead nurturing、campaign | 偏营销自动化，非产品资料驱动 |
| 客户旅程 | Dittofeed | journey、事件触发、多渠道 | 可借鉴培育路径，不承担客户匹配 |
| 邮件列表 | listmonk | 高性能邮件列表 | 更适合 newsletter，不适合 B2B 获客全链路 |
| BI | Metabase/Superset | 看板和报表 | 可嵌入/集成，不做产品核心 |
| 产品分析 | PostHog | 事件、漏斗、实验 | 用于产品运营，不是客户获客引擎 |
| 自动化 | n8n/Activepieces/Windmill | 连接器和外部自动化 | 核心流程不交给通用自动化 |

## 5. 获客相关开源项目评估

### 5.1 OpenOutreach

来源：

- https://github.com/eracle/OpenOutreach

定位：

- 自托管 B2B lead generation/outreach 工具，使用 LinkedIn 做 discovery，Email 做 outreach。

可借鉴：

- 从产品描述和目标市场出发发现潜在联系人。
- LinkedIn discovery 到 email outreach 的链路。
- 自托管部署叙事。
- lead qualification 工作流。

风险：

- LinkedIn 自动化和抓取存在平台政策风险。
- 不适合作为我们正式产品的默认自动化能力。
- 需要审查代码质量、维护状态、license 和账号安全。

建议：

- 作为“直接触达 + LinkedIn discovery”参考项目。
- 不直接纳入核心链路。
- 如果集成，只做企业自担风险的可选连接器，默认关闭。

### 5.2 OutreachStud.io

来源：

- https://github.com/OutreachStud-io/studio
- https://outreachstud.io/

定位：

- 开源冷邮件/outreach 软件，聚焦 cold emailing、newsletter、transactional email。

可借鉴：

- outreach campaign 对象。
- email sequence。
- 联系人列表和模板。
- 邮件发送/跟进体验。

风险：

- 项目处于 alpha 或早期状态。
- 冷邮件只是获客路径之一。

建议：

- 借鉴信息架构和邮件 campaign 体验。
- 不作为核心发送引擎依赖。

### 5.3 Email-automation

来源：

- https://github.com/PaulleDemon/Email-automation

定位：

- 开源 cold outreach/email automation 工具。

可借鉴：

- 个性化邮件、计划发送、跟进的轻量实现。

风险：

- 偏个人/轻量工具。
- 不具备企业级审计、合规、权限和私有化交付要求。

建议：

- 只作为轻量邮件自动化参考。
- 不集成。

### 5.4 sales-outreach-automation-langgraph

来源：

- https://github.com/kaymen99/sales-outreach-automation-langgraph

定位：

- 使用 AI agents/LangGraph 做 lead research、qualification、outreach，并连接 CRM。

可借鉴：

- lead research agent 分工。
- qualification report。
- personalized messaging。
- HubSpot/Airtable/Google Sheets 集成思路。

风险：

- 更像样例项目，不是成熟产品底座。
- agent 自动化需要严格证据链和失败处理。

建议：

- 借鉴 agent 工作流和评测用例。
- 不直接集成到生产核心。

### 5.5 langgraph-lead-qualification

来源：

- https://github.com/EmpoweredHouse/langgraph-lead-qualification

定位：

- 基于 conference/structured lead data 做 enrichment、qualification、scoring、message generation。

可借鉴：

- 会议/展会线索提取。
- lead scoring。
- 个性化消息生成。

风险：

- 场景较窄。
- 不覆盖完整私有化交付。

建议：

- 借鉴“展会名录 -> 客户评分 -> 触达素材”的路径。

### 5.6 builderz-labs marketing dashboard / Hermes dashboard

来源：

- https://github.com/builderz-labs/hermes-dashboard

定位：

- Marketing operations dashboard，覆盖 CRM、outreach、content、analytics、automation。

可借鉴：

- 营销运营控制台信息架构。
- CRM + outreach + content + analytics 聚合视角。
- AI agent team 运行监控叙事。

风险：

- 更偏 dashboard/demo。
- 不等同于产品资料驱动的获客系统。

建议：

- 借鉴“作战控制台”视角。
- 不作为功能底座。

### 5.7 Mautic

来源：

- https://github.com/mautic/mautic

定位：

- 开源 marketing automation。

可借鉴：

- lead nurturing。
- campaign builder。
- scoring。
- landing page/form。
- email workflow。

风险：

- 主要面向 inbound/lifecycle marketing。
- 对出海企业的 Product DNA、客户匹配、关键人关系支持不足。

建议：

- 内容种草、长期培育阶段可集成或参考。
- 不承担冷启动获客主系统。

### 5.8 Dittofeed

来源：

- https://github.com/dittofeed/dittofeed

定位：

- 开源 omni-channel customer engagement，支持 journey、broadcast、事件触发、多渠道。

可借鉴：

- journey 编排。
- 事件驱动触达。
- 分群和订阅状态。
- 多渠道消息抽象。

风险：

- 更偏已识别用户/客户旅程。
- 不解决客户发现和 Product DNA。

建议：

- 后期用于内容培育、温客户 journey 或作为参考。

### 5.9 Chatwoot

来源：

- https://github.com/chatwoot/chatwoot

定位：

- 开源 omnichannel inbox / customer support。

可借鉴：

- 统一收件箱。
- conversation assignment。
- WhatsApp/社媒/邮件会话管理。
- 团队协作。

风险：

- 偏客服支持，不是获客路径编排。

建议：

- 回复中枢和对话接管可借鉴。
- 可作为可选集成目标。

## 6. 不建议直接集成的高风险能力

### 6.1 LinkedIn 自动化

原因：

- 平台政策风险高。
- 账号封禁风险高。
- 企业客户会要求责任边界。

处理：

- 默认只做草稿、提醒、CRM 记录、手动辅助。
- 自动化作为高风险可选连接器，需显式配置和审计。

### 6.2 自建邮件服务器作为默认方案

项目：

- Postal。
- Mailu。

问题：

- 邮件送达率不是搭建 SMTP 就能解决。
- IP reputation、DNS、投诉率、退信、预热、黑名单都需要长期运维。

处理：

- 默认优先 Gmail/Outlook/企业邮箱草稿或客户已有 ESP。
- 自建邮件服务器只作为高级客户选项。

### 6.3 未审计的 scraping 项目

原因：

- 法律、条款、稳定性和账号风险不可控。
- 可能引入代理、验证码、绕风控等灰色能力。

处理：

- 优先使用客户授权数据、公开可用数据、合规 API、导入数据。
- 抓取类能力要放在连接器风险等级里。

## 7. 推荐技术组合

### 7.1 早期最小可靠组合

- PostgreSQL。
- pgvector。
- 对象存储：本地文件或 MinIO/RustFS 二选一。
- Docling 或 Unstructured 做文档解析 POC。
- LiteLLM 或自研轻量 AI Gateway Client。
- Langfuse 做 LLM trace/eval POC。
- 自研 Product DNA、Lead Graph、Route Engine。

### 7.2 中期企业组合

- PostgreSQL + pgvector。
- Qdrant 视规模引入。
- Temporal 做长任务。
- Keycloak 支持企业 SSO。
- Metabase/Superset 做内嵌或独立分析。
- Chatwoot/Twenty/CRM 做集成目标。
- Mautic/Dittofeed 做培育和内容 journey 参考或集成。

### 7.3 连接器组合

- Email：Gmail/Outlook 草稿优先。
- CRM：HubSpot/Pipedrive/Salesforce/飞书表格同步。
- 内容：AiToEarn。
- Web data：Firecrawl/Crawlee 作为可选网页解析和采集能力，需合规封装。
- Newsletter/培育：listmonk/Mautic/Dittofeed 视客户场景接入。

## 8. 文档同步判断

需要同步的文档：

1. README
   - 增加本文件索引。

2. 总纲与产品蓝图
   - 增加“核心自研、底座集成”的技术策略。

3. 私有化部署与 AI 中转站架构
   - 增加开源组件治理、供应链安全和可选集成边界。

4. 版本路线图与研发拆分
   - Phase 0 增加开源选型审查。
   - Phase 2/3 增加 POC 和连接器边界。

5. Sell-ready 正式可售标准
   - 增加开源 license、安全、SBOM、版本锁定和漏洞响应要求。

暂不需要同步的文档：

- Product DNA：保持业务 schema，不混入工具选型。
- Lead Graph：保持数据模型，不混入具体数据库选型。
- 获客闭环：保持业务路径，不混入项目清单。
- AiToEarn 接入方案：只在后续具体 API 设计时补充。

## 9. 下一步建议

1. 建立开源项目评估表。
2. 对 Docling、Unstructured、LiteLLM、Langfuse、OpenOutreach、OutreachStud.io、Mautic、Dittofeed、Chatwoot、Twenty 做技术 POC 分级。
3. 明确每个项目的 license、部署方式、维护状态、安全风险、二次开发成本。
4. 先做 3 个 POC：
   - 产品资料解析 POC。
   - AI Gateway + trace POC。
   - 获客路径/销售素材 POC。
5. 任何高风险自动化能力先不进默认产品，只进入可选连接器研究。
