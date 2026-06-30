import {
  Activity,
  BarChart3,
  Bell,
  Check,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  Database,
  FileText,
  LayoutDashboard,
  ListChecks,
  MessageSquareReply,
  Network,
  Radar,
  Search,
  Settings,
  Sparkles,
  Target,
  CircleHelp,
  X,
} from "lucide-react";
import clsx from "clsx";
import { campaigns, navItems } from "../data";

const navIcons = {
  command: LayoutDashboard,
  materials: FileText,
  campaigns: Target,
  radar: Radar,
  actions: ListChecks,
  replies: MessageSquareReply,
  handoff: ClipboardCheck,
  signals: Sparkles,
  review: BarChart3,
  settings: Settings,
};

export function AppShell({ activePage, setActivePage, children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Network size={22} /></div>
          <div>
            <div className="brand-title">增长引擎</div>
          </div>
        </div>

        <nav className="side-nav">
          {navItems.map((item) => {
            const Icon = navIcons[item.id] || CircleDot;
            return (
              <button
                key={item.id}
                className={clsx("nav-item", activePage === item.id && "active")}
                aria-label={item.label}
                title={item.label}
                onClick={() => setActivePage(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="usage-card">
          <strong>本月使用情况</strong>
          {[
            ["邮件配额", "62%", "62,480 / 100,000", "green"],
            ["渠道触达", "48%", "24,312 / 50,000", "teal"],
            ["银豆调用", "55%", "275,680 / 500,000", "amber"],
          ].map(([label, value, meta, tone]) => (
            <div className="usage-row" key={label}>
              <div><span>{label}</span><small>{value}</small></div>
              <i><b className={tone} style={{ width: value }} /></i>
              <em>{meta}</em>
            </div>
          ))}
        </div>

        <div className="side-status">
          <div className="status-dot" />
          <div>
            <strong>系统健康</strong>
            <span>能力可用 · 审核开启</span>
          </div>
        </div>
      </aside>
      <main className="workspace">{children}</main>
    </div>
  );
}

export function TopBar({ activeCampaign, setActiveCampaign, country, setCountry, industry, setIndustry }) {
  return (
    <header className="topbar">
      <div className="topbar-controls">
        <label className="select-control">
          <Target size={15} />
          <select value={activeCampaign} onChange={(event) => setActiveCampaign(event.target.value)}>
            {campaigns.map((campaign) => (
              <option key={campaign.id} value={campaign.id}>{campaign.name}</option>
            ))}
          </select>
          <ChevronDown size={14} />
        </label>
        <label className="plain-filter">
          <span>国家/地区：</span>
          <select value={country} onChange={(event) => setCountry(event.target.value)}>
            <option value="全部">全部</option>
            <option value="美国">美国</option>
            <option value="德国">德国</option>
            <option value="新加坡">新加坡</option>
            <option value="瑞典">瑞典</option>
          </select>
        </label>
        <label className="plain-filter">
          <span>行业：</span>
          <select value={industry} onChange={(event) => setIndustry(event.target.value)}>
            <option value="全部">全部</option>
            <option value="智能仓储">工业制造</option>
            <option value="连锁餐饮">连锁餐饮</option>
            <option value="B2B 经销">B2B 经销</option>
            <option value="医疗供应链">医疗供应链</option>
            <option value="零售科技">零售科技</option>
          </select>
        </label>
        <div className="search-box">
          <Search size={15} />
          <input placeholder="搜索客户、关键人、证据" />
          <kbd>⌘K</kbd>
        </div>
        <button className="top-icon has-badge" aria-label="通知"><Bell size={18} /><span>6</span></button>
        <button className="top-icon" aria-label="帮助"><CircleHelp size={18} /></button>
        <div className="user-chip">
          <div className="avatar">李</div>
          <div><strong>李明</strong><span>销售经理</span></div>
          <ChevronDown size={14} />
        </div>
      </div>
      <div className="health-dot"><span />系统健康</div>
    </header>
  );
}

export function Toast({ notice }) {
  if (!notice) return null;
  return (
    <div className="toast">
      <Check size={16} />
      <span>{notice}</span>
    </div>
  );
}

export function EvidenceDrawer({ account, onClose }) {
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="evidence-drawer" onClick={(event) => event.stopPropagation()}>
        <button className="drawer-close" onClick={onClose}><X size={17} /></button>
        <p>证据链</p>
        <h2>{account.company}</h2>
        <span className="drawer-subtitle">所有推荐动作必须可追溯到资料、网页、互动或人工判断。</span>
        {account.evidence.map((item, index) => (
          <div className="drawer-evidence" key={item}>
            <span>{index + 1}</span>
            <strong>{item}</strong>
            <small>{index % 2 === 0 ? "公开网页 · 置信度高" : "销售资料 · 待人工确认"}</small>
          </div>
        ))}
      </aside>
    </div>
  );
}

export function HealthRows() {
  return ["资料解析", "AI 建议", "渠道连接", "审计记录"].map((item, index) => (
    <div className="health-row" key={item}>
      <span className={index === 2 ? "warn-dot" : "ok-dot"} />
      <strong>{item}</strong>
      <small>{index === 2 ? "部分渠道待授权" : "正常"}</small>
    </div>
  ));
}

export function SectionIcon({ type }) {
  const iconMap = { activity: Activity, database: Database };
  const Icon = iconMap[type] || Activity;
  return <Icon size={19} />;
}
