import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileText,
  Flame,
  Gauge,
  ListChecks,
  LockKeyhole,
  MailCheck,
  MessageSquareReply,
  PackageCheck,
  PanelRightOpen,
  Route,
  Settings,
  Sparkles,
  Target,
  Upload,
  Users,
  Workflow,
  X,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import clsx from "clsx";
import { AccountTable } from "../components/AccountTable";
import { ActionRail, KpiStrip, OperationalBand, RouteCard } from "../components/DashboardWidgets";
import { CustomerRadar } from "../components/CustomerRadar";
import { HealthRows } from "../components/Layout";
import { accounts, campaigns, pathEffectData, productDna, replies } from "../data";
import { getStatusClass, getStatusLabel, toneLabels } from "../schema/actionState";

export function GrowthCommand({
  filteredAccounts,
  selectedAccount,
  selectedAccountId,
  setSelectedAccountId,
  selectedActionId,
  setSelectedActionId,
  actionItems,
  activeTab,
  setActiveTab,
  setActivePage,
  openEvidence,
  notify,
}) {
  return (
    <>
      <KpiStrip />
      <section className="command-grid">
        <CustomerRadar
          filteredAccounts={filteredAccounts}
          selectedAccountId={selectedAccountId}
          setSelectedAccountId={setSelectedAccountId}
        />
        <RouteCard
          account={selectedAccount}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          openEvidence={openEvidence}
          notify={notify}
          dense
        />
        <ActionRail
          actionItems={actionItems}
          selectedActionId={selectedActionId}
          setSelectedActionId={setSelectedActionId}
          selectedAccount={selectedAccount}
        />
      </section>
      <OperationalBand setActivePage={setActivePage} />
    </>
  );
}

export function MaterialsView({ notify }) {
  const [dnaStage, setDnaStage] = useState(2);
  const parseSteps = ["资料接收", "结构解析", "DNA 草稿", "人工确认"];

  return (
    <section className="page-grid two-col">
      <div className="surface upload-surface">
        <div className="section-title">
          <Upload size={19} />
          <div>
            <p>产品资料</p>
            <h2>上传资料生成 Product DNA</h2>
          </div>
        </div>
        <div className="drop-zone">
          <PackageCheck size={34} />
          <strong>拖入产品手册、目录、报价表、认证文件或官网链接</strong>
          <span>系统会抽取卖点、应用场景、目标客户和资料缺口</span>
          <button
            onClick={() => {
              setDnaStage((stage) => Math.min(stage + 1, parseSteps.length - 1));
              notify("资料已加入解析队列，Product DNA 将在完成后更新。");
            }}
          >
            选择资料
          </button>
        </div>
        <div className="parse-steps">
          {parseSteps.map((step, index) => (
            <div key={step} className={clsx(index <= dnaStage && "active")}>
              <span>{index + 1}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
        <div className="file-list">
          {["Industrial Catalog 2026.pdf", "North America Cases.docx", "Certification Pack.zip"].map((file, index) => (
            <div key={file} className="file-row">
              <FileText size={16} />
              <span>{file}</span>
              <strong>{index === 0 ? "已解析" : index === 1 ? "解析中" : "待补证据"}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="surface dna-detail">
        <div className="section-title">
          <Bot size={19} />
          <div>
            <p>Product DNA 草稿</p>
            <h2>{productDna.product}</h2>
          </div>
        </div>
        <div className="dna-score">
          <strong>{productDna.completeness}%</strong>
          <span>资料完整度</span>
        </div>
        <h3>核心卖点</h3>
        <div className="chip-cloud">
          {productDna.strengths.map((item) => <span key={item}>{item}</span>)}
        </div>
        <h3>目标客户假设</h3>
        <div className="chip-cloud muted">
          {productDna.targetCustomers.map((item) => <span key={item}>{item}</span>)}
        </div>
        <h3>资料缺口</h3>
        <div className="gap-list">
          {productDna.gaps.map((gap) => (
            <div key={gap}><AlertTriangle size={15} />{gap}</div>
          ))}
        </div>
        <div className="action-buttons dna-actions">
          <button className="primary" onClick={() => notify("目标客户假设已生成，并同步到战役创建向导。")}><Target size={15} /> 生成目标客户假设</button>
          <button onClick={() => notify("Product DNA 草稿已确认，版本记录更新为 v4。")}><Check size={15} /> 确认 DNA</button>
        </div>
      </div>
    </section>
  );
}

export function CampaignsView({ notify }) {
  return (
    <section className="page-grid two-col">
      <div className="surface wizard">
        <div className="section-title">
          <Workflow size={19} />
          <div>
            <p>创建战役向导</p>
            <h2>从目标市场到获客路径</h2>
          </div>
        </div>
        {["选择产品资料", "确认国家和行业", "设置客户类型", "选择路径偏好"].map((step, index) => (
          <div className="wizard-step" key={step}>
            <span>{index + 1}</span>
            <div>
              <strong>{step}</strong>
              <p>{index === 0 ? "使用当前 Product DNA v4" : "可由系统推荐，也可人工调整"}</p>
            </div>
            <Check size={16} />
          </div>
        ))}
        <button className="primary wide" onClick={() => notify("客户池和获客路径生成任务已创建。")}>生成客户池和获客路径</button>
      </div>
      <div className="surface campaign-list">
        <div className="section-title">
          <Activity size={19} />
          <div>
            <p>战役状态</p>
            <h2>3 个战役正在运行</h2>
          </div>
        </div>
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="campaign-row">
            <div>
              <strong>{campaign.name}</strong>
              <p>{campaign.market} · {campaign.stage}</p>
            </div>
            <span>{campaign.health}</span>
            <small>{campaign.blockage}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export function RadarView({ filteredAccounts, selectedAccountId, setSelectedAccountId, selectedAccount, activeTab, setActiveTab, openEvidence, notify }) {
  const [radarMode, setRadarMode] = useState("graph");
  const [temperatureFilter, setTemperatureFilter] = useState("全部");
  const radarAccounts = useMemo(() => filteredAccounts.filter((account) => (
    temperatureFilter === "全部" || account.temperature === temperatureFilter
  )), [filteredAccounts, temperatureFilter]);
  const visibleRadarAccounts = radarAccounts.length ? radarAccounts : filteredAccounts;

  return (
    <section className="page-grid radar-page">
      <div className="radar-workspace">
        <div className="radar-toolbar">
          <div>
            <p>客户雷达</p>
            <h2>图谱看机会，列表做筛选</h2>
          </div>
          <div className="toolbar-controls">
            <div className="segmented">
              <button className={radarMode === "graph" ? "active" : ""} onClick={() => setRadarMode("graph")}>图谱</button>
              <button className={radarMode === "list" ? "active" : ""} onClick={() => setRadarMode("list")}>列表</button>
            </div>
            <label className="mini-select">
              <select value={temperatureFilter} onChange={(event) => setTemperatureFilter(event.target.value)}>
                <option value="全部">全部温度</option>
                <option value="hot">热客户</option>
                <option value="warm">温客户</option>
                <option value="cold">冷客户</option>
              </select>
              <ChevronDown size={14} />
            </label>
          </div>
        </div>
        {radarMode === "graph" ? (
          <CustomerRadar
            filteredAccounts={visibleRadarAccounts}
            selectedAccountId={selectedAccountId}
            setSelectedAccountId={setSelectedAccountId}
            compact
          />
        ) : (
          <AccountTable
            accountsForTable={visibleRadarAccounts}
            selectedAccountId={selectedAccountId}
            setSelectedAccountId={setSelectedAccountId}
          />
        )}
      </div>
      <RouteCard
        account={selectedAccount}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openEvidence={openEvidence}
        notify={notify}
      />
    </section>
  );
}

export function ActionsView({ actionItems, selectedActionId, setSelectedActionId, updateActionStatus, notify }) {
  const selected = actionItems.find((action) => action.id === selectedActionId) || actionItems[0];
  const account = accounts.find((item) => item.id === selected.accountId);
  return (
    <section className="page-grid two-col">
      <div className="surface">
        <div className="section-title">
          <ListChecks size={19} />
          <div>
            <p>今日动作</p>
            <h2>优先处理高影响任务</h2>
          </div>
        </div>
        <div className="action-table">
          {actionItems.map((action) => (
            <button
              key={action.id}
              className={clsx(selectedActionId === action.id && "active", getStatusClass(action.status))}
              onClick={() => setSelectedActionId(action.id)}
            >
              <span>{action.priority}</span>
              <strong>{action.title}</strong>
              <small>{getStatusLabel(action.status)}</small>
              <time>{action.due}</time>
            </button>
          ))}
        </div>
      </div>
      <div className="surface action-detail">
        <div className="section-title">
          <PanelRightOpen size={19} />
          <div>
            <p>动作详情</p>
            <h2>{selected.title}</h2>
          </div>
        </div>
        <div className="detail-block">
          <span>关联客户</span>
          <strong>{account.company}</strong>
          <p>{account.productFit}</p>
        </div>
        <div className="detail-block">
          <span>推荐理由</span>
          <p>{selected.impact}</p>
        </div>
        <div className="action-buttons">
          <button
            className="primary"
            onClick={() => {
              updateActionStatus(selected.id, "approved");
              notify("已通过动作，并创建下一步销售任务。");
            }}
          >
            <Check size={15} /> 通过并创建下一步
          </button>
          <button
            onClick={() => {
              updateActionStatus(selected.id, "editing");
              notify("动作进入编辑状态，可调整素材和执行时间。");
            }}
          >
            <FileText size={15} /> 编辑
          </button>
          <button
            onClick={() => {
              updateActionStatus(selected.id, "rejected");
              notify("动作已驳回，原因将进入复盘记录。");
            }}
          >
            <X size={15} /> 驳回
          </button>
          <button
            onClick={() => {
              updateActionStatus(selected.id, "completed");
              notify("动作已完成，结果已进入战役复盘。");
            }}
          >
            <Check size={15} /> 标记完成
          </button>
        </div>
      </div>
    </section>
  );
}

export function RepliesView({ setActivePage, notify }) {
  const [activeReplyId, setActiveReplyId] = useState(replies[0].id);
  const reply = replies.find((item) => item.id === activeReplyId) || replies[0];
  const account = accounts.find((item) => item.id === reply.accountId);
  return (
    <section className="page-grid two-col">
      <div className="surface">
        <div className="section-title">
          <MailCheck size={19} />
          <div>
            <p>回复中枢</p>
            <h2>把互动信号转成下一步动作</h2>
          </div>
        </div>
        <div className="reply-list">
          {replies.map((item) => (
            <button key={item.id} className={item.id === activeReplyId ? "active" : ""} onClick={() => setActiveReplyId(item.id)}>
              <span>{item.intent}</span>
              <strong>{item.from}</strong>
              <p>{item.summary}</p>
              <time>{item.time}</time>
            </button>
          ))}
        </div>
      </div>
      <div className="surface conversation">
        <div className="section-title">
          <MessageSquareReply size={19} />
          <div>
            <p>{account.company}</p>
            <h2>{reply.from} 的回复建议</h2>
          </div>
        </div>
        <div className="message inbound">{reply.summary}</div>
        <div className="message suggestion">
          <span>AI 建议回复</span>
          <p>感谢您的反馈。我们可以先提供适配贵司场景的资料包，并补充交付周期、认证文件和报价前问题清单，方便您内部评估。</p>
        </div>
        <div className="action-buttons">
          <button
            className="primary"
            onClick={() => {
              notify("已创建销售接管任务。");
              setActivePage("handoff");
            }}
          >
            <ClipboardCheck size={15} /> 转销售接管
          </button>
          <button onClick={() => notify("回复进入编辑状态，可由业务员确认后发送。")}><FileText size={15} /> 编辑回复</button>
        </div>
      </div>
    </section>
  );
}

export function HandoffView() {
  const hotAccounts = accounts.filter((account) => account.temperature === "hot");
  return (
    <section className="page-grid two-col">
      <div className="surface">
        <div className="section-title">
          <ClipboardCheck size={19} />
          <div>
            <p>机会接管</p>
            <h2>成熟机会交给销售推进</h2>
          </div>
        </div>
        {hotAccounts.map((account) => (
          <div key={account.id} className="handoff-row">
            <strong>{account.company}</strong>
            <p>{account.stage} · {account.keyPerson}</p>
            <span>{account.nextAction}</span>
          </div>
        ))}
      </div>
      <div className="surface pipeline">
        <div className="section-title">
          <Route size={19} />
          <div>
            <p>接管阶段</p>
            <h2>报价、样品、会议任务</h2>
          </div>
        </div>
        {["报价前问题", "样品确认", "方案会议", "成交/长期培育"].map((stage, index) => (
          <div className="pipeline-stage" key={stage}>
            <span>{index + 1}</span>
            <strong>{stage}</strong>
            <small>{index === 0 ? "5 个客户" : index === 1 ? "3 个客户" : index === 2 ? "2 个客户" : "6 个客户"}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SignalsView() {
  return (
    <section className="page-grid two-col">
      <div className="surface">
        <div className="section-title">
          <Sparkles size={19} />
          <div>
            <p>内容信号</p>
            <h2>用内容互动制造温客户</h2>
          </div>
        </div>
        {["德语餐饮采购场景帖", "仓储效率对比图", "东南亚代理招商短内容"].map((task, index) => (
          <div className="signal-row" key={task}>
            <strong>{task}</strong>
            <p>引用 Product DNA · 关联 {index + 3} 个目标客户群</p>
            <span>{index === 0 ? "待发布" : index === 1 ? "互动回流" : "草稿"}</span>
          </div>
        ))}
      </div>
      <div className="surface">
        <div className="section-title">
          <Users size={19} />
          <div>
            <p>回流信号</p>
            <h2>互动触发销售动作</h2>
          </div>
        </div>
        {accounts.slice(0, 3).map((account) => (
          <div className="reply-row" key={account.id}>
            <span>{toneLabels[account.temperature]}</span>
            <strong>{account.company}</strong>
            <p>{account.signal}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ReviewView() {
  return (
    <section className="page-grid two-col">
      <div className="surface">
        <div className="section-title">
          <BarChart3 size={19} />
          <div>
            <p>路径复盘</p>
            <h2>哪些路径真的带来回复</h2>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={pathEffectData}>
            <CartesianGrid stroke="#edf1f4" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis hide />
            <Tooltip />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {pathEffectData.map((entry, index) => (
                <Cell key={entry.name} fill={["#157f68", "#2f6fd3", "#c58b23", "#8d6fd1", "#d05d4f"][index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="surface">
        <div className="section-title">
          <Gauge size={19} />
          <div>
            <p>复盘建议</p>
            <h2>下一轮优化 Product DNA</h2>
          </div>
        </div>
        {[
          "补齐 UL 认证页后，美国智能仓储客户可扩大 17%。",
          "内容种草对欧洲餐饮采购路径更有效，建议提升德语素材权重。",
          "代理商路径需要明确 MOQ、区域保护和样品价。",
        ].map((item) => (
          <div className="insight-row" key={item}><Flame size={16} />{item}</div>
        ))}
      </div>
    </section>
  );
}

export function SettingsView() {
  return (
    <section className="page-grid two-col">
      <div className="surface">
        <div className="section-title">
          <Settings size={19} />
          <div>
            <p>设置</p>
            <h2>权限、渠道和审计</h2>
          </div>
        </div>
        {["用户与角色", "渠道连接", "审计日志", "数据边界", "开源组件"].map((item) => (
          <div className="settings-row" key={item}>
            <LockKeyhole size={16} />
            <strong>{item}</strong>
            <span>可配置</span>
          </div>
        ))}
      </div>
      <div className="surface">
        <div className="section-title">
          <Activity size={19} />
          <div>
            <p>系统状态</p>
            <h2>能力可用，审核开启</h2>
          </div>
        </div>
        <HealthRows />
      </div>
    </section>
  );
}

