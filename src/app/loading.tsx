"use client";

import { motion, type Variants } from "motion/react";
import { Skeleton } from "@/components/ui/skeleton";
import { AppSidebar } from "@/components/AppSidebar";
import { Header } from "@/components/Header";

const shimmerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const shimmerItem: Variants = {
  hidden: { opacity: 0, scale: 0.95, filter: "blur(5px)" },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  },
};

export default function Loading() {
  return (
    <>
      <AppSidebar />
      <main className="flex-1 flex flex-col min-w-0 relative bg-background">
        <Header />
        <div className="flex-1 overflow-y-auto w-full">
          <motion.div
            variants={shimmerContainer}
            initial="hidden"
            animate="show"
            className="mx-auto max-w-[1600px] p-6 space-y-6"
          >
            {/* KPI Row Skeletons */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <motion.div key={i} variants={shimmerItem}>
                  <Skeleton className="h-32 w-full rounded-xl" />
                </motion.div>
              ))}
            </div>

            {/* Middle Row Skeletons */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <motion.div variants={shimmerItem} className="col-span-1">
                <Skeleton className="h-[400px] w-full rounded-xl" />
              </motion.div>
              <motion.div variants={shimmerItem} className="col-span-1 lg:col-span-2">
                <Skeleton className="h-[400px] w-full rounded-xl" />
              </motion.div>
            </div>

            {/* Bottom Row Skeletons */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <motion.div variants={shimmerItem} className="col-span-1">
                <Skeleton className="h-[500px] w-full rounded-xl" />
              </motion.div>
              <motion.div variants={shimmerItem} className="col-span-1 lg:col-span-2">
                <Skeleton className="h-[500px] w-full rounded-xl" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
    </>
  );
}
