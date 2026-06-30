import { useMemo, useRef, useState } from "react";
import "@xyflow/react/dist/style.css";
import { AppShell, EvidenceDrawer, Toast, TopBar } from "./components/Layout";
import { accounts, actions, campaigns } from "./data";
import {
  ActionsView,
  CampaignsView,
  GrowthCommand,
  HandoffView,
  MaterialsView,
  RadarView,
  RepliesView,
  ReviewView,
  SettingsView,
  SignalsView,
} from "./views/Pages";

export function App() {
  const [activePage, setActivePage] = useState("command");
  const [activeCampaign, setActiveCampaign] = useState(campaigns[0].id);
  const [country, setCountry] = useState("全部");
  const [industry, setIndustry] = useState("全部");
  const [selectedAccountId, setSelectedAccountId] = useState(accounts[0].id);
  const [selectedActionId, setSelectedActionId] = useState(actions[0].id);
  const [actionItems, setActionItems] = useState(actions);
  const [activeTab, setActiveTab] = useState("路径");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef(null);

  function notify(message) {
    setNotice(message);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(""), 2200);
  }

  function updateActionStatus(actionId, status) {
    setActionItems((items) => items.map((item) => (
      item.id === actionId ? { ...item, status } : item
    )));
  }

  const filteredAccounts = useMemo(() => accounts.filter((account) => {
    const countryMatch = country === "全部" || account.country === country;
    const industryMatch = industry === "全部" || account.industry === industry;
    return countryMatch && industryMatch;
  }), [country, industry]);

  const visibleAccounts = filteredAccounts.length ? filteredAccounts : accounts;
  const selectedAccount = visibleAccounts.find((account) => account.id === selectedAccountId) || visibleAccounts[0];

  const pages = {
    command: (
      <GrowthCommand
        filteredAccounts={visibleAccounts}
        selectedAccount={selectedAccount}
        selectedAccountId={selectedAccount.id}
        setSelectedAccountId={setSelectedAccountId}
        selectedActionId={selectedActionId}
        setSelectedActionId={setSelectedActionId}
        actionItems={actionItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setActivePage={setActivePage}
        openEvidence={() => setDrawerOpen(true)}
        notify={notify}
      />
    ),
    materials: <MaterialsView notify={notify} />,
    campaigns: <CampaignsView notify={notify} />,
    radar: (
      <RadarView
        filteredAccounts={visibleAccounts}
        selectedAccountId={selectedAccount.id}
        setSelectedAccountId={setSelectedAccountId}
        selectedAccount={selectedAccount}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openEvidence={() => setDrawerOpen(true)}
        notify={notify}
      />
    ),
    actions: (
      <ActionsView
        actionItems={actionItems}
        selectedActionId={selectedActionId}
        setSelectedActionId={setSelectedActionId}
        updateActionStatus={updateActionStatus}
        notify={notify}
      />
    ),
    replies: <RepliesView setActivePage={setActivePage} notify={notify} />,
    handoff: <HandoffView />,
    signals: <SignalsView />,
    review: <ReviewView />,
    settings: <SettingsView />,
  };

  return (
    <AppShell activePage={activePage} setActivePage={setActivePage}>
      <TopBar
        activeCampaign={activeCampaign}
        setActiveCampaign={setActiveCampaign}
        country={country}
        setCountry={setCountry}
        industry={industry}
        setIndustry={setIndustry}
      />
      {pages[activePage] || pages.command}
      {drawerOpen && <EvidenceDrawer account={selectedAccount} onClose={() => setDrawerOpen(false)} />}
      <Toast notice={notice} />
    </AppShell>
  );
}

