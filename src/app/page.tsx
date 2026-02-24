"use client";

import { useState } from "react";
import { motion, type Variants } from "motion/react";
import { AppSidebar } from "@/components/AppSidebar";
import { Header } from "@/components/Header";
import { KpiGrid } from "@/components/KpiGrid";
import { RevenueBreakdownChart } from "@/components/RevenueBreakdownChart";
import { TrafficSourcesChart } from "@/components/TrafficSourcesChart";
import { RecentActivityFeed } from "@/components/RecentActivityFeed";
import { TransactionsTable } from "@/components/TransactionsTable";

type Period = "12m" | "30d";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", duration: 0.45, bounce: 0 },
  },
};

export default function VibrantDenseDashboard() {
  const [period, setPeriod] = useState<Period>("12m");

  return (
    <>
      <AppSidebar />

      <main className="flex-1 flex flex-col min-w-0 relative bg-background">
        <Header />

        <div className="flex-1 overflow-y-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="mx-auto max-w-[1600px] p-6 space-y-6"
          >
            {/* KPI Row — updates when period tab changes */}
            <motion.div variants={itemVariants}>
              <KpiGrid period={period} />
            </motion.div>

            {/* Middle Row: Charts */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <RevenueBreakdownChart period={period} onPeriodChange={setPeriod} />
              <TrafficSourcesChart />
            </motion.div>

            {/* Bottom Row: Activity & Transactions */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="h-full">
                <RecentActivityFeed />
              </div>
              <TransactionsTable />
            </motion.div>
          </motion.div>
        </div>
      </main>
    </>
  );
}
