# MetricsFlow — Vibrant Dense Dashboard

A premium, data-dense analytics dashboard built with **Next.js 16**, **React 19**, and **Motion**. Designed to feel alive—every interaction is intentional, every transition is buttery smooth.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

## ✨ Features

### Data Visualisation

- **KPI Grid** — Four metric cards with sparklines, trend badges, and period-aware data toggling (12 months / 30 days).
- **Revenue Breakdown Chart** — Stacked bar chart with animated entry, period switching via FLIP-animated tab indicators.
- **Traffic Sources** — Donut chart with percentage breakdown across channels.

### Interactive Data Table

- **Live Search** — Filter transactions instantly by customer name, email, or ID.
- **Column Sorting** — Click-to-sort on Date and Amount columns with smooth FLIP row reordering.
- **Status Filtering** — Multi-select dropdown to filter by Paid, Pending, or Overdue.
- **Pagination** — Navigate through 50+ transaction rows, 10 per page.

### Motion & Micro-Interactions

- **Staggered Page Entry** — Dashboard sections cascade in with spring physics and a subtle blur-to-clear effect.
- **FLIP Tab Indicator** — The active period pill slides between buttons using `layoutId`.
- **AnimatePresence Expansion** — Activity feed items smoothly unroll when toggling "View All".
- **Layout Row Animations** — Table rows glide to new positions on sort, rather than snapping.

### Design

- **Custom SVG Brand Identity** — Hand-crafted gradient logo (blue → violet → rose) used in the sidebar and as the favicon.
- **Collapsible Sidebar** — Full navigation with user profile footer.
- **Responsive Layout** — Adapts from mobile to ultrawide (max 1600px content area).

## 🛠 Tech Stack

| Layer      | Technology                                                                  |
| ---------- | --------------------------------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org/)                                           |
| UI Library | [React 19](https://react.dev/)                                              |
| Styling    | [Tailwind CSS 4](https://tailwindcss.com/)                                  |
| Components | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) |
| Animation  | [Motion](https://motion.dev/) (Framer Motion)                               |
| Data Table | [TanStack Table v8](https://tanstack.com/table)                             |
| Language   | [TypeScript 5](https://www.typescriptlang.org/)                             |

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css        # Design tokens & theme variables
│   ├── icon.svg           # Custom gradient favicon
│   ├── layout.tsx         # Root layout with sidebar provider
│   ├── loading.tsx        # Loading skeleton
│   └── page.tsx           # Dashboard page with period state
├── components/
│   ├── AppSidebar.tsx     # Collapsible navigation sidebar
│   ├── Header.tsx         # Top bar with search & notifications
│   ├── KpiGrid.tsx        # 4-card metrics row with sparklines
│   ├── Logo.tsx           # Custom SVG brand logo component
│   ├── RecentActivityFeed.tsx  # Timeline feed with expand/collapse
│   ├── RevenueBreakdownChart.tsx  # Bar chart with period tabs
│   ├── TrafficSourcesChart.tsx    # Donut chart
│   ├── TransactionsTable.tsx      # Full-featured data table
│   └── ui/               # shadcn/ui primitives
├── data/
│   └── mockData.ts        # 50 transactions, 12M & 30D datasets
├── hooks/
│   └── use-mobile.ts      # Responsive breakpoint hook
└── lib/
    └── utils.ts           # Utility functions (cn, etc.)
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

## 🌐 Deployment

This project is deployed on **Vercel** with automatic deployments on push to `main`.

**Live Demo:** [dashboard-vibrant-dense.vercel.app](https://dashboard-vibrant-dense.vercel.app)

## 📄 License

MIT
