export const MOCK_USER = {
  name: "Alex Morgan",
  role: "Admin",
  avatar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCjsnItXcf98xso09FBG7PWNpJcpFLJZ9WFm-5aVX_oB8disA1j-n8hFWfhzVO3nowvotqdvjVriZkh4pCRtKUiPUoQ_Yj_-T5wRTtt9WR94USXtP3dU8jsnz0_ImEb7JGIzVXXXSFbmvxDgtw1g_FecmEDb3g486CJFLDnXYFWP3VkTa0SMmAaon360ZGJe608h31XJkVGrxi6BUggQ0M3K8j8cRLfbKwHuKzSW886pFfKGTxDfejLTSVK6iVgjgVysVKBEoe8FmQ",
};

// ─── KPIs ────────────────────────────────────────────────────────────────────

export const MOCK_KPIS = {
  revenue: { value: "$124,500", trend: 12, trendType: "up", title: "Total Revenue" },
  users: { value: "8,420", trend: 5, trendType: "up", title: "Active Users" },
  signups: { value: "1,240", trend: 18, trendType: "up", title: "New Signups" },
  duration: { value: "4m 32s", trend: 2, trendType: "down", title: "Avg. Session" },
};

export const MOCK_KPIS_30D = {
  revenue: { value: "$9,840", trend: 8, trendType: "up", title: "Total Revenue" },
  users: { value: "2,105", trend: 3, trendType: "up", title: "Active Users" },
  signups: { value: "318", trend: 22, trendType: "up", title: "New Signups" },
  duration: { value: "3m 58s", trend: 5, trendType: "down", title: "Avg. Session" },
};

// ─── Revenue chart data ────────────────────────────────────────────────────────

export type RevenueDataPoint = {
  label: string;
  recurring: number;
  oneTime: number;
  total: number;
};

export const MOCK_REVENUE_12M: RevenueDataPoint[] = [
  { label: "Jan", recurring: 24000, oneTime: 9500, total: 33500 },
  { label: "Feb", recurring: 28500, oneTime: 11200, total: 39700 },
  { label: "Mar", recurring: 26800, oneTime: 8400, total: 35200 },
  { label: "Apr", recurring: 34200, oneTime: 14800, total: 49000 },
  { label: "May", recurring: 31000, oneTime: 12000, total: 43000 },
  { label: "Jun", recurring: 43500, oneTime: 17300, total: 60800 },
  { label: "Jul", recurring: 40200, oneTime: 19100, total: 59300 },
  { label: "Aug", recurring: 37600, oneTime: 15200, total: 52800 },
  { label: "Sep", recurring: 51000, oneTime: 21500, total: 72500 },
  { label: "Oct", recurring: 48700, oneTime: 18900, total: 67600 },
  { label: "Nov", recurring: 56400, oneTime: 22100, total: 78500 },
  { label: "Dec", recurring: 62000, oneTime: 24800, total: 86800 },
];

// Last 30 days (day index 1–30, labels are short date strings)
export const MOCK_REVENUE_30D: RevenueDataPoint[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2024, 0, 25); // base date
  date.setDate(date.getDate() - (29 - i));
  const label = `${date.toLocaleString("default", { month: "short" })} ${date.getDate()}`;
  const base = 200 + Math.floor(Math.sin(i * 0.6) * 100 + Math.random() * 150);
  const recurring = Math.max(100, Math.round(base * 0.7));
  const oneTime = Math.max(30, Math.round(base * 0.3));
  return { label, recurring, oneTime, total: recurring + oneTime };
});

// ─── Traffic ──────────────────────────────────────────────────────────────────

export const MOCK_TRAFFIC = [
  { source: "Direct", percentage: 35, color: "bg-primary" },
  { source: "Social", percentage: 25, color: "bg-secondary" },
  { source: "Organic", percentage: 25, color: "bg-accent" },
  { source: "Referral", percentage: 15, color: "bg-emerald-500" },
];

// ─── Activity feed ─────────────────────────────────────────────────────────────

export const MOCK_ACTIVITIES = [
  {
    id: 1,
    title: "New user registered",
    description: "Sarah Jenkins joined the team",
    time: "2 mins ago",
    icon: "person_add",
    colorStyle: "bg-indigo-50 border-indigo-100 text-indigo-600",
  },
  {
    id: 2,
    title: "Subscription upgraded",
    description: "Acme Corp upgraded to Pro Plan",
    time: "1 hour ago",
    icon: "payments",
    colorStyle: "bg-emerald-50 border-emerald-100 text-emerald-600",
  },
  {
    id: 3,
    title: "New file uploaded",
    description: "Q3_Financial_Report.pdf",
    time: "3 hours ago",
    icon: "cloud_upload",
    colorStyle: "bg-blue-50 border-blue-100 text-primary",
  },
  {
    id: 4,
    title: "Server Alert",
    description: "High CPU usage detected on Node-4",
    time: "5 hours ago",
    icon: "warning",
    colorStyle: "bg-rose-50 border-rose-100 text-rose-500",
  },
  {
    id: 5,
    title: "Integration connected",
    description: "Slack workspace linked successfully",
    time: "7 hours ago",
    icon: "link",
    colorStyle: "bg-violet-50 border-violet-100 text-violet-600",
  },
  {
    id: 6,
    title: "Report generated",
    description: "Monthly revenue report is ready",
    time: "12 hours ago",
    icon: "bar_chart",
    colorStyle: "bg-sky-50 border-sky-100 text-sky-600",
  },
  {
    id: 7,
    title: "New user registered",
    description: "Daniel Park joined from organic search",
    time: "1 day ago",
    icon: "person_add",
    colorStyle: "bg-indigo-50 border-indigo-100 text-indigo-600",
  },
  {
    id: 8,
    title: "Subscription downgraded",
    description: "TechStart Inc. moved to Starter Plan",
    time: "1 day ago",
    icon: "trending_down",
    colorStyle: "bg-amber-50 border-amber-100 text-amber-600",
  },
  {
    id: 9,
    title: "API rate limit hit",
    description: "endpoint /api/v2/exports exceeded quota",
    time: "2 days ago",
    icon: "aod",
    colorStyle: "bg-rose-50 border-rose-100 text-rose-500",
  },
  {
    id: 10,
    title: "New enterprise deal",
    description: "GlobalEdge Ltd. signed the Enterprise plan",
    time: "3 days ago",
    icon: "handshake",
    colorStyle: "bg-emerald-50 border-emerald-100 text-emerald-600",
  },
];

// ─── Transactions (50 rows) ────────────────────────────────────────────────────

type TransactionStatus = "Paid" | "Pending" | "Overdue";

const AVATARS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBXnBSc3GnKaUYV8dDBZeP3kC990LNFbEaNUKMdDR41PPrmK9AcBBmWIFBlxoKJsthwDrl4HKDJOo54OTkbNmhECH-YtSrHa5IXqQxFmiP86kMOBLzDeoSP4pSNyDVFpp9chZO1qk5FTjdELRJFZzhmVXu4Ufb-gw-ItuIVWuX_mpt5cu4ejLqcA1nn-LEKBulnOQkaFd1n4Nq42Zhbq104pPBHUmF9oQyuLsCxMVL9PpSSemXmhhih5mAPtacfxACDzMo91ZyGGTM",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAgibA_qJzNBPuIMARa64KI_YEFGKArQS5z3Hgm5YLSwJOBpa_HxXAueBjt7UVz9aCco3ls1VkUYsnoGP4ZBNtTdEUW9VyDQjo1hsZDst9TmOvDUP3jVyzRhUif7SIJSGKteKP-Kg9YDnzpsOr9Hi4hBMJGGRMWMCQhrpbEQW1J-rgId0KWoE4cD3NOlPMI31vDDSIVjTKm3g-_xAi7mIshRAlqTbXNCG32XuOqv1IqG_dkqUoklm1UDAfvM_dhyq7yKrtLzrBQ4Hk",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC9EcVcwOQm-P2_VoOTvHYP5EXtsFzWL79SHt39DYrYMZFAi_HrdlItsV3KaEfH5VeNp0ARtbc4JJJOjQkXCfqBA7TtyJAzYALaRR7Qlpclr_e6Yvf0S2R9JnMTfyRHCl4EGPO2jn4TzJ8xAKanbQNINCbdlS0pyKIYzhqnbUzyd8P790ow775H_woiVec2EE5kcVPu4JZOB4Rv-5KB_dSKd40xq-t1EsJi5EmLl_fj1da00eA0DP9hHSAfwPWWxmgJaufHy2cq5YQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBhnQsf04RpV6vW5FlhGMKDUbQpLg5691chz4lMZ0WT3RclorhjVNNl7vtl4SwRGqTLswfJrUkpdeUlFDqwWJig65qTCsZczFWqUV_fFQ9z306mnx-e9pMFmjwFO8QJgK2BOeZAV9Cm0aFu9-ivzn9fxoVgGAN2FTejLHOWe46mToH3JbZO44S2GmNO3-MzqE6I84JPykWALH_5nEAyydQeT1nzPHNQfTWFDHMBWvzKNR63eureYAzFf0lpW9XDjvP2H4PzeMdPBH8",
];

const CUSTOMERS = [
  { name: "Liam Johnson", email: "liam@example.com" },
  { name: "Olivia Smith", email: "olivia@design.co" },
  { name: "Noah Williams", email: "noah@tech.io" },
  { name: "James Brown", email: "james@corp.net" },
  { name: "Emma Wilson", email: "emma@startup.dev" },
  { name: "William Davis", email: "will@enterprise.co" },
  { name: "Ava Martinez", email: "ava@marketing.io" },
  { name: "Lucas Garcia", email: "lucas@studio.design" },
  { name: "Sophia Anderson", email: "sophia@ventures.com" },
  { name: "Ethan Thompson", email: "ethan@labs.tech" },
  { name: "Isabella Jackson", email: "isabella@agency.co" },
  { name: "Mason White", email: "mason@digital.net" },
  { name: "Charlotte Harris", email: "charlotte@creative.io" },
  { name: "Logan Clark", email: "logan@growth.dev" },
  { name: "Mia Lewis", email: "mia@solutions.co" },
  { name: "Alexander Lee", email: "alex@platform.io" },
  { name: "Amelia Walker", email: "amelia@cloud.net" },
  { name: "Elijah Hall", email: "elijah@systems.dev" },
  { name: "Harper Allen", email: "harper@media.co" },
  { name: "Daniel Young", email: "daniel@fintech.io" },
];

const STATUSES: TransactionStatus[] = ["Paid", "Pending", "Overdue"];
// Weighted so Paid is most common, Overdue is least
const STATUS_WEIGHTS = [0.55, 0.3, 0.15];

function weightedStatus(): TransactionStatus {
  const r = Math.random();
  if (r < STATUS_WEIGHTS[0]) return "Paid";
  if (r < STATUS_WEIGHTS[0] + STATUS_WEIGHTS[1]) return "Pending";
  return "Overdue";
}

function buildTransactions() {
  // Seed for deterministic output — use a simple index-based approach
  const results = [];
  // First 4 are the original rows (for visual parity)
  const seedRows: Array<{
    id: string;
    customerIdx: number;
    date: string;
    amountCents: number;
    status: TransactionStatus;
  }> = [
    { id: "TRX-001", customerIdx: 0, date: "Oct 24, 2024", amountCents: 120000, status: "Paid" },
    { id: "TRX-002", customerIdx: 1, date: "Oct 23, 2024", amountCents: 85000, status: "Pending" },
    { id: "TRX-003", customerIdx: 2, date: "Oct 22, 2024", amountCents: 240000, status: "Overdue" },
    { id: "TRX-004", customerIdx: 3, date: "Oct 21, 2024", amountCents: 15000, status: "Paid" },
  ];

  for (const s of seedRows) {
    const c = CUSTOMERS[s.customerIdx];
    results.push({
      id: s.id,
      customer: { name: c.name, email: c.email, avatar: AVATARS[s.customerIdx % AVATARS.length] },
      date: s.date,
      amount: `$${(s.amountCents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      amountCents: s.amountCents,
      status: s.status,
    });
  }

  // Generate remaining 46 rows spanning Jan–Oct 2024
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
  let statusCounts = { Paid: 0, Pending: 0, Overdue: 0 };

  for (let i = 5; i <= 50; i++) {
    const custIdx = (i - 1) % CUSTOMERS.length;
    const c = CUSTOMERS[custIdx];
    const month = months[Math.floor((i - 1) % months.length)];
    const day = 1 + ((i * 7) % 28);
    const paddedDay = day < 10 ? `0${day}` : `${day}`;
    const date = `${month} ${paddedDay}, 2024`;

    // Ensure we don't get too many Overdue early — use deterministic offset
    let status: TransactionStatus;
    if (i % 7 === 0) status = "Overdue";
    else if (i % 3 === 0) status = "Pending";
    else status = "Paid";
    statusCounts[status]++;

    // Amounts vary: small, medium, large tiers
    const tier = i % 3;
    const amountCents =
      tier === 0
        ? 5000 + ((i * 317) % 20000) // $50–$250
        : tier === 1
          ? 25000 + ((i * 1237) % 80000) // $250–$1050
          : 100000 + ((i * 4321) % 200000); // $1000–$3000

    results.push({
      id: `TRX-${i.toString().padStart(3, "0")}`,
      customer: {
        name: c.name,
        email: c.email,
        avatar: AVATARS[custIdx % AVATARS.length],
      },
      date,
      amount: `$${(amountCents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      amountCents,
      status,
    });
  }

  return results;
}

export const MOCK_TRANSACTIONS = buildTransactions();
