"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_ACTIVITIES } from "@/data/mockData";

const PREVIEW_COUNT = 5;

export function RecentActivityFeed() {
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? MOCK_ACTIVITIES : MOCK_ACTIVITIES.slice(0, PREVIEW_COUNT);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] h-full relative">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
        <button
          onClick={() => setExpanded((v) => !v)}
          className="text-primary hover:underline text-sm font-medium transition-colors"
        >
          {expanded ? "Show Less" : "View All"}
        </button>
      </div>

      <div className="space-y-6 relative overflow-hidden pt-2 -mt-2">
        {/* Vertical Timeline Line */}
        <div className="absolute left-[19px] top-4 bottom-2 w-0.5 bg-gray-100" />

        <div className="relative z-10 space-y-6">
          <AnimatePresence initial={false}>
            {visible.map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="relative flex gap-4 group cursor-pointer pb-2">
                  <div
                    className={`relative z-10 flex size-10 flex-none items-center justify-center rounded-full border ${activity.colorStyle} transition-transform duration-150 group-hover:scale-110 shadow-sm bg-white`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{activity.icon}</span>
                  </div>
                  <div className="flex flex-col pt-1 group-hover:translate-x-1 transition-transform duration-150">
                    <p className="text-sm font-semibold text-slate-900 transition-colors group-hover:text-primary">
                      {activity.title}
                    </p>
                    <p className="text-xs text-slate-500">{activity.description}</p>
                    <span className="mt-1 text-[10px] font-medium text-slate-400">{activity.time}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
