import {
  AlertTriangle,
  ArrowRight,
  Check,
  CircleUserRound,
  Database,
  FileText,
  Flame,
  MessageCircle,
  PanelRightOpen,
  Route,
  Target,
  UserRoundCheck,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import clsx from "clsx";
import { kpis, productDna, replies, trendData } from "../data";
import { getStatusClass, getStatusLabel, toneClass, toneLabels } from "../schema/actionState";

const kpiIcons = {
  matched_accounts: Users,
  warm_accounts: Flame,
  hot_accounts: Target,
  reply_signals: MessageCircle,
  handoff_ready: UserRoundCheck,
};

export function KpiStrip() {
  return (
    <section className="kpi-strip">
      {kpis.map((kpi) => (
        <button key={kpi.key} className={clsx("kpi-card", kpi.tone)} title={kpi.owner}>
          <i>{(() => {
            const Icon = kpiIcons[kpi.key] || Target;
            return <Icon size={23} />;
          })()}</i>
          <span>{kpi.label}</span>
          <strong>{kpi.value}</strong>
          <small>↑ {kpi.delta} vs 上月</small>
        </button>
      ))}
    </section>
  );
}

export function RouteCard({ account, activeTab, setActiveTab, openEvidence, notify, dense = false }) {
  return (
    <aside className={clsx("route-card", dense && "dense")}>
      <div className="route-card-header">
        <div>
          <p>选中客户</p>
          <h2>{account.company}</h2>
          <span>{account.country} · 俄勒冈州 · {account.type}</span>
          <small className="company-meta">工业设备制造商 · 员工 500-1,000</small>
        </div>
        <div className={clsx("score-badge", toneClass[account.temperature])}>
          <strong>{account.score}</strong>
          <span>{toneLabels[account.temperature]}</span>
        </div>
      </div>

      <div className="social-row">
        <button>in</button>
        <button>◎</button>
        <button>▣</button>
        <button className="detail-link">查看公司详情 →</button>
      </div>

      <div className="tab-row">
        {["路径", "证据", "素材"].map((tab) => (
          <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "路径" && (
        <div className="route-body">
          <div className="route-subtabs">
            <button className="active">推荐路径</button>
            <button>多路径对比</button>
          </div>
          <div className="route-score-strip">
            <span>推荐路径评分</span>
            <strong>{account.routeScore}</strong>
            <div><i style={{ width: `${account.routeScore}%` }} /></div>
          </div>
          <div className="flight-plan">
            {account.route.map((step, index) => (
              <div key={step} className="flight-step">
                <span>{index + 1}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
          <div className="next-action">
            <Route size={17} />
            <div>
              <span>下一步动作</span>
              <strong>{account.nextAction}</strong>
            </div>
          </div>
          {dense ? (
            <div className="route-snapshot">
              <span>推荐依据</span>
              {account.routeReasons.slice(0, 2).map((reason) => (
                <strong key={reason}><Check size={14} />{reason}</strong>
              ))}
            </div>
          ) : (
            <>
              <div className="route-explain">
                <h3>推荐原因</h3>
                {account.routeReasons.map((reason) => (
                  <div key={reason}><Check size={14} />{reason}</div>
                ))}
              </div>
              <div className="route-explain muted">
                <h3>可替代路径</h3>
                {account.alternativeRoutes.map((route) => (
                  <div key={route}><ArrowRight size={14} />{route}</div>
                ))}
              </div>
              <div className="material-tags">
                {account.requiredMaterials.map((item) => <span key={item}>{item}</span>)}
              </div>
            </>
          )}
          {!dense && (
            <div className="contact-strip">
              {["John Miller", "Sarah Chen", "David Wilson"].map((person, index) => (
                <div key={person}><span>{person.slice(0, 1)}</span><strong>{person}</strong><small>{["采购总监", "运营总监", "设备工程师"][index]}</small></div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "证据" && (
        <div className="evidence-list">
          {account.evidence.map((item) => (
            <button key={item} onClick={openEvidence}>
              <Database size={15} />
              <span>{item}</span>
            </button>
          ))}
        </div>
      )}

      {activeTab === "素材" && (
        <div className="material-preview">
          <div className="material-sheet">
            <span>{account.material}</span>
            <h3>{account.company} 场景沟通包</h3>
            <p>包含产品摘要、场景卖点、异议回应、报价前问题和关键证据引用。</p>
          </div>
          <div className="action-buttons">
            <button className="primary" onClick={() => notify("销售素材已通过审核，下一步动作已加入队列。")}><Check size={15} /> 通过审核</button>
            <button onClick={() => notify("已打开素材编辑态，可调整卖点和证据引用。")}><FileText size={15} /> 编辑素材</button>
          </div>
        </div>
      )}

      <div className="risk-line">
        <AlertTriangle size={15} />
        <span>{dense ? "客户近期未活跃，建议以提升效果" : account.risk}</span>
      </div>
    </aside>
  );
}

export function ActionRail({ actionItems, selectedActionId, setSelectedActionId, selectedAccount }) {
  return (
    <aside className="action-rail">
      <div className="panel-heading compact-heading">
        <div>
          <p>今日优先动作</p>
          <h2>按影响排序</h2>
        </div>
        <span className="rail-count">{actionItems.length}</span>
      </div>
      <div className="rail-tabs">
        <button className="active">全部 <span>12</span></button>
        <button>需我处理 <span>8</span></button>
        <button>自动执行 <span>4</span></button>
      </div>
      <div className="action-list">
        {actionItems.map((action) => (
          <button
            key={action.id}
            className={clsx("action-item", selectedActionId === action.id && "active", action.priority.toLowerCase(), getStatusClass(action.status))}
            onClick={() => setSelectedActionId(action.id)}
          >
            <div>
              <span>{action.priority === "P0" ? "高优先级" : action.priority === "P1" ? "处理中" : "中优先级"}</span>
              <div className="avatar-stack"><i>M</i><i>J</i>{action.id === "act_03" && <b>+3</b>}</div>
              <strong>{action.title}</strong>
              <small>{action.type} · {getStatusLabel(action.status)} · {action.impact}</small>
            </div>
            <time>{action.due}</time>
            <em>{action.status === "blocked" ? "去查看" : action.status === "draft" ? "去创建" : action.status === "approved" ? "去补充" : "去审核"}</em>
          </button>
        ))}
      </div>
      <div className="approval-box">
        <PanelRightOpen size={18} />
        <div>
          <span>当前客户</span>
          <strong>{selectedAccount.company}</strong>
          <small>所有外发动作默认需人工审核</small>
        </div>
      </div>
    </aside>
  );
}

export function OperationalBand({ setActivePage }) {
  return (
    <section className="operational-band">
      <div className="chart-panel campaign-health-card">
        <div className="panel-heading mini">
          <div>
            <p>战役健康</p>
            <h3>全部 6</h3>
          </div>
        </div>
        {[
          ["北美工业设备战役 Q2", "82%"],
          ["欧洲精密制造战役 Q2", "76%"],
          ["亚太自动化设备战役 Q2", "64%"],
          ["中东能源设备战役 Q2", "58%"],
        ].map(([name, value]) => (
          <div className="health-meter" key={name}>
            <div><strong>{name}</strong><small>进行中</small><span>健康 {value}</span></div>
            <i><b style={{ width: value }} /></i>
          </div>
        ))}
        <button className="subtle-link">查看全部战役 →</button>
      </div>

      <div className="reply-panel">
        <div className="panel-heading mini">
          <div>
            <p>回复中枢（实时）</p>
            <h3><span>全部 247</span><span>高意向 28</span><span>需处理 36</span></h3>
          </div>
          <button onClick={() => setActivePage("replies")}>查看</button>
        </div>
        {replies.slice(0, 2).map((reply) => (
          <div className="reply-row" key={reply.id}>
            <span>{reply.intent}</span>
            <strong>{reply.from}</strong>
            <p>{reply.summary}</p>
          </div>
        ))}
      </div>

      <div className="pipeline-mini">
        <div className="panel-heading mini">
          <div>
            <p>机会接管管道</p>
            <h3>待接管 36</h3>
          </div>
        </div>
        <div className="mini-pipeline-columns">
          {["待接管", "已接管", "赢单"].map((stage, index) => (
            <div key={stage}>
              <strong>{stage}</strong>
              <small>{[36, 12, 5][index]}</small>
              {["PrecisionWorks Inc.", "Apex Industrial Co.", "Nordic Precision AB"].slice(0, index === 2 ? 2 : 3).map((name) => <span key={name}>{name}</span>)}
            </div>
          ))}
        </div>
      </div>

      <div className="dna-panel">
        <div className="panel-heading mini">
          <div>
            <p>Product DNA 完整度</p>
            <h3>{productDna.completeness + 5}%</h3>
          </div>
          <button onClick={() => setActivePage("materials")}>补资料</button>
        </div>
        <div className="dna-ring-card">
          <strong>{productDna.completeness + 5}%</strong>
          <span>良好</span>
          <i />
        </div>
        <div className="gap-tags">
          {["客户案例", "认证文件", "价格策略", "技术规格"].map((gap) => <span key={gap}>{gap}</span>)}
        </div>
      </div>
    </section>
  );
}
