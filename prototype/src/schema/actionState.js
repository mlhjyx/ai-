export const ACTION_STATUS_LABELS = {
  draft: "草稿",
  pending_review: "待审核",
  editing: "编辑中",
  approved: "已通过",
  scheduled: "已排期",
  in_progress: "处理中",
  completed: "已完成",
  failed: "失败",
  blocked: "阻塞",
  rejected: "已驳回",
  reviewed: "已复盘",
  cancelled: "已取消",
  opportunity_created: "已转机会",
};

export const ACTION_TRANSITIONS = {
  draft: ["pending_review", "cancelled"],
  pending_review: ["approved", "editing", "rejected"],
  editing: ["pending_review", "cancelled"],
  approved: ["scheduled", "in_progress", "blocked"],
  scheduled: ["in_progress", "blocked", "cancelled"],
  in_progress: ["completed", "failed", "blocked"],
  completed: ["reviewed", "opportunity_created"],
  failed: ["editing", "cancelled"],
  blocked: ["editing", "cancelled"],
  rejected: ["editing", "cancelled"],
  reviewed: [],
};

export function getStatusLabel(status) {
  return ACTION_STATUS_LABELS[status] || status;
}

export function getStatusClass(status) {
  if (["approved", "completed", "reviewed", "opportunity_created", "已通过", "已完成"].includes(status)) return "done";
  if (["rejected", "blocked", "failed", "已驳回", "阻塞"].includes(status)) return "blocked";
  if (["draft", "pending_review", "editing", "草稿", "待审核", "编辑中"].includes(status)) return "editing";
  return "";
}

export const toneLabels = {
  hot: "热客户",
  warm: "温客户",
  cold: "冷客户",
};

export const toneClass = {
  hot: "hot",
  warm: "warm",
  cold: "cold",
};

