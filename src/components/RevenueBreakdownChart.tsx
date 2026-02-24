"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_REVENUE_12M, MOCK_REVENUE_30D, type RevenueDataPoint } from "@/data/mockData";

type Period = "12m" | "30d";

interface RevenueBreakdownChartProps {
  period: Period;
  onPeriodChange: (p: Period) => void;
}

export function RevenueBreakdownChart({ period, onPeriodChange }: RevenueBreakdownChartProps) {
  const data: RevenueDataPoint[] = period === "12m" ? MOCK_REVENUE_12M : MOCK_REVENUE_30D;
  const maxTotal = Math.max(...data.map((d) => d.total));

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] lg:col-span-2 flex flex-col h-[400px]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Revenue Breakdown</h3>
          <p className="text-sm text-slate-500">Monthly recurring vs one-time payments</p>
        </div>
        <div className="flex gap-2 rounded-lg bg-gray-50 p-1">
          <button
            onClick={() => onPeriodChange("12m")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              period === "12m" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:bg-gray-200"
            }`}
          >
            12 Months
          </button>
          <button
            onClick={() => onPeriodChange("30d")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              period === "30d" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:bg-gray-200"
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* Y-axis labels + bars */}
      <div className="flex-1 w-full flex items-end gap-4 px-2 pb-2 relative overflow-hidden">
        {/* Y Axis Labels */}
        <div className="absolute left-0 h-[260px] flex flex-col justify-between text-xs text-slate-400 pointer-events-none">
          <span>${Math.round(maxTotal / 1000)}k</span>
          <span>${Math.round((maxTotal * 0.75) / 1000)}k</span>
          <span>${Math.round((maxTotal * 0.5) / 1000)}k</span>
          <span>${Math.round((maxTotal * 0.25) / 1000)}k</span>
          <span>$0</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={period}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-1 items-end justify-around h-full ml-8 gap-1"
          >
            {data.map((bar, i) => {
              const heightPct = maxTotal > 0 ? (bar.total / maxTotal) * 100 : 0;
              const recurringRatio = bar.total > 0 ? bar.recurring / bar.total : 0;

              return (
                <div
                  key={bar.label}
                  className="flex w-full flex-col justify-end gap-[2px] group cursor-pointer"
                  style={{ height: `${heightPct}%` }}
                  title={`${bar.label}: $${bar.total.toLocaleString()}`}
                >
                  {/* one-time (top — secondary) */}
                  <motion.div
                    className="w-full rounded-t bg-secondary opacity-90 group-hover:opacity-100 transition-opacity"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.02, ease: "easeOut" }}
                    style={{ height: `${(1 - recurringRatio) * 100}%`, originY: 1 }}
                  />
                  {/* recurring (bottom — primary) */}
                  <motion.div
                    className="w-full bg-primary opacity-90 group-hover:opacity-100 transition-opacity"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.02, ease: "easeOut" }}
                    style={{ height: `${recurringRatio * 100}%`, originY: 1 }}
                  />
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* X-axis labels */}
      <div className="mt-4 flex justify-around pl-8 text-xs font-medium text-slate-500 uppercase tracking-wider overflow-hidden">
        {period === "12m"
          ? MOCK_REVENUE_12M.map((d) => <span key={d.label}>{d.label}</span>)
          : // 30D: only show every 5th label to avoid crowding
            MOCK_REVENUE_30D.map((d, i) => (
              <span key={d.label} className={i % 5 === 0 ? "visible" : "invisible"}>
                {i % 5 === 0 ? d.label.split(" ")[1] : "·"}
              </span>
            ))}
      </div>
    </div>
  );
}
