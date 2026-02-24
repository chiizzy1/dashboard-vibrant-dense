import React from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-gray-200 bg-white/80 px-6 backdrop-blur-md shrink-0">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="-ml-2 md:hidden text-slate-500 hover:text-slate-900" />
        <h1 className="text-xl font-bold text-slate-900">Command Center</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
            search
          </span>
          <input
            className="h-10 w-64 rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            placeholder="Search metrics..."
            type="text"
          />
        </div>
        <button className="relative rounded-full bg-gray-50 p-2 text-slate-500 hover:bg-gray-100 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute right-2 top-2 size-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>
      </div>
    </header>
  );
}
