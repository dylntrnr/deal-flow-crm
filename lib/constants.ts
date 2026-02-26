export const STAGES = [
  { label: "Inbound", value: "Inbound", slug: "inbound", accent: "border-gray-500" },
  { label: "Screening", value: "Screening", slug: "screening", accent: "border-blue-500" },
  { label: "First Call", value: "First Call", slug: "first-call", accent: "border-indigo-500" },
  { label: "Due Diligence", value: "Due Diligence", slug: "due-diligence", accent: "border-purple-500" },
  { label: "Decision", value: "Decision", slug: "decision", accent: "border-amber-500" },
  { label: "Closed Won", value: "Closed Won", slug: "closed-won", accent: "border-emerald-500" },
  { label: "Closed Lost", value: "Closed Lost", slug: "closed-lost", accent: "border-red-500" },
];

export const SECTOR_COLORS: Record<string, string> = {
  healthtech: "bg-emerald-500/20 text-emerald-200 border-emerald-500/40",
  fintech: "bg-blue-500/20 text-blue-200 border-blue-500/40",
  saas: "bg-indigo-500/20 text-indigo-200 border-indigo-500/40",
  "ai/ml": "bg-purple-500/20 text-purple-200 border-purple-500/40",
  medtech: "bg-teal-500/20 text-teal-200 border-teal-500/40",
  consumer: "bg-pink-500/20 text-pink-200 border-pink-500/40",
  hardware: "bg-orange-500/20 text-orange-200 border-orange-500/40",
  other: "bg-gray-500/20 text-gray-200 border-gray-500/40",
};

export const LEAD_SOURCES = ["inbound", "intro", "cold", "network"] as const;

export const NOTE_TYPES = [
  { value: "general", label: "General" },
  { value: "call", label: "Call" },
  { value: "meeting", label: "Meeting" },
  { value: "email", label: "Email" },
  { value: "dd", label: "DD" },
];

export const DD_CHECKLIST_ITEMS = [
  "Pitch deck reviewed",
  "Financials reviewed (P&L, balance sheet, projections)",
  "Cap table reviewed",
  "Reference calls completed (2+)",
  "Customer calls completed (2+)",
  "Legal/corporate docs reviewed",
  "Background checks",
  "Market sizing validated",
  "Competitive landscape mapped",
  "Term sheet reviewed",
  "Investment memo written",
];
