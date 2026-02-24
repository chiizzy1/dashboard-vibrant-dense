import React from "react";
import { MOCK_TRAFFIC } from "@/data/mockData";

export function TrafficSourcesChart() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col h-[400px]">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-900">Traffic Sources</h3>
        <p className="text-sm text-slate-500">Where your users are coming from</p>
      </div>

      <div className="flex flex-1 items-center justify-center relative">
        {/* Conic Gradient Donut Chart */}
        <div
          className="relative size-48 rounded-full shadow-inner transform transition-transform hover:scale-105 duration-200"
          style={{ background: "conic-gradient(#3b82f6 0% 35%, #8b5cf6 35% 60%, #f43f5e 60% 85%, #10b981 85% 100%)" }}
        >
          <div className="absolute inset-0 m-auto size-32 rounded-full bg-white flex items-center justify-center flex-col shadow-sm">
            <span className="text-3xl font-bold text-slate-900">85k</span>
            <span className="text-xs text-slate-500 uppercase tracking-wide">Visits</span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        {MOCK_TRAFFIC.map((source, index) => (
          <div key={index} className="flex items-center gap-2 group cursor-pointer">
            <span
              className={`size-3 rounded-full ${source.color} transition-transform group-hover:scale-125 duration-150`}
            ></span>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500">{source.source}</span>
              <span className="text-sm font-bold text-slate-900">{source.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
