"use client";

import React from "react";
import { MOCK_KPIS, MOCK_KPIS_30D } from "@/data/mockData";

type Period = "12m" | "30d";

interface KpiGridProps {
  period: Period;
}

const SPARKLINE_REVENUE = [40, 70, 50, 85, 60, 90, 100];
const SPARKLINE_USERS = [30, 45, 60, 50, 75, 65, 80];
const SPARKLINE_SIGNUPS = [20, 40, 30, 50, 60, 80, 70];
const SPARKLINE_SESSION = [80, 75, 70, 65, 60, 55, 50];

function Sparkline({ values, colorClass, hoverColorClass }: { values: number[]; colorClass: string; hoverColorClass: string }) {
  return (
    <div className="mt-4 flex h-12 items-end justify-between gap-1">
      {values.map((v, i) => (
        <div key={i} className={`w-full rounded-t ${colorClass} ${hoverColorClass} transition-all`} style={{ height: `${v}%` }} />
      ))}
    </div>
  );
}

export function KpiGrid({ period }: KpiGridProps) {
  const kpis = period === "12m" ? MOCK_KPIS : MOCK_KPIS_30D;

  const cards = [
    {
      data: kpis.revenue,
      badgeClass: "bg-emerald-100 text-emerald-700",
      icon: kpis.revenue.trendType === "up" ? "trending_up" : "trending_down",
      sparkline: SPARKLINE_REVENUE,
      sparkColor: "bg-primary/20 group-hover:bg-primary",
    },
    {
      data: kpis.users,
      badgeClass: "bg-blue-100 text-blue-700",
      icon: kpis.users.trendType === "up" ? "trending_up" : "trending_down",
      sparkline: SPARKLINE_USERS,
      sparkColor: "bg-secondary/20 group-hover:bg-secondary",
    },
    {
      data: kpis.signups,
      badgeClass: "bg-indigo-100 text-indigo-700",
      icon: kpis.signups.trendType === "up" ? "trending_up" : "trending_down",
      sparkline: SPARKLINE_SIGNUPS,
      sparkColor: "bg-accent/20 group-hover:bg-accent",
    },
    {
      data: kpis.duration,
      badgeClass: "bg-rose-100 text-rose-700",
      icon: kpis.duration.trendType === "up" ? "trending_up" : "trending_down",
      sparkline: SPARKLINE_SESSION,
      sparkColor: "bg-emerald-200/50 group-hover:bg-emerald-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.data.title}
          className="group relative flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">{card.data.title}</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900">{card.data.value}</h3>
            </div>
            <span className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${card.badgeClass}`}>
              <span className="material-symbols-outlined text-[14px]">{card.icon}</span>
              {card.data.trend}%
            </span>
          </div>
          <Sparkline
            values={card.sparkline}
            colorClass={card.sparkColor.split(" ")[0]}
            hoverColorClass={card.sparkColor.split(" ").slice(1).join(" ")}
          />
        </div>
      ))}
    </div>
  );
}
