import React from "react";
import { MOCK_USER } from "@/data/mockData";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Logo } from "@/components/Logo";

export function AppSidebar() {
  return (
    <Sidebar className="border-r border-gray-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] z-50">
      <SidebarHeader className="h-16 flex items-center flex-row px-6 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-3 w-full">
          <Logo className="size-8 shrink-0" />
          <h1 className="text-lg font-bold tracking-tight text-slate-900 truncate">MetricsFlow</h1>
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-white p-2">
        <SidebarGroup>
          <SidebarMenu className="gap-1">
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className="h-11 px-4 py-3 gap-3 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <a href="#">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    dashboard
                  </span>
                  <span className="text-sm font-medium">Overview</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className="h-11 px-4 py-3 gap-3 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-gray-50 transition-colors"
              >
                <a href="#">
                  <span className="material-symbols-outlined">bar_chart</span>
                  <span className="text-sm font-medium">Analytics</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className="h-11 px-4 py-3 gap-3 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-gray-50 transition-colors"
              >
                <a href="#">
                  <span className="material-symbols-outlined">group</span>
                  <span className="text-sm font-medium">Customers</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className="h-11 px-4 py-3 gap-3 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-gray-50 transition-colors"
              >
                <a href="#">
                  <span className="material-symbols-outlined">account_balance_wallet</span>
                  <span className="text-sm font-medium">Finance</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <div className="my-2 border-t border-gray-100 mx-2"></div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-400 text-xs font-semibold uppercase tracking-wider px-2 mb-1">
            Settings
          </SidebarGroupLabel>
          <SidebarMenu className="gap-1">
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className="h-11 px-4 py-3 gap-3 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-gray-50 transition-colors"
              >
                <a href="#">
                  <span className="material-symbols-outlined">settings</span>
                  <span className="text-sm font-medium">Preferences</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className="h-11 px-4 py-3 gap-3 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-gray-50 transition-colors"
              >
                <a href="#">
                  <span className="material-symbols-outlined">integration_instructions</span>
                  <span className="text-sm font-medium">Integrations</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 bg-white mt-auto">
        <button className="flex items-center gap-3 w-full p-3 rounded-xl border border-gray-100 bg-gray-50 hover:bg-gray-100 transition-colors text-left group">
          <Avatar className="size-10 overflow-hidden rounded-full bg-gray-200">
            <AvatarImage src={MOCK_USER.avatar} alt={MOCK_USER.name} />
            <AvatarFallback>{MOCK_USER.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">{MOCK_USER.name}</p>
            <p className="text-xs text-slate-500 truncate">{MOCK_USER.role}</p>
          </div>
          <span className="material-symbols-outlined text-slate-400 hover:text-slate-600 ml-auto transition-colors">logout</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
