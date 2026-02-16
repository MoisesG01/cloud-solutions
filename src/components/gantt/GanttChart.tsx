"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import type { GanttTask } from "@/data/scenarios";
import { cn } from "@/lib/utils";

interface GanttChartProps {
  tasks: GanttTask[];
  totalWeeks?: number;
  className?: string;
}

export function GanttChart({ tasks, totalWeeks: propTotalWeeks, className }: GanttChartProps) {
  const totalWeeks = useMemo(() => {
    if (propTotalWeeks) return propTotalWeeks;
    const maxEnd = Math.max(...tasks.map((t) => t.endWeek), 12);
    return Math.min(maxEnd + 2, 20);
  }, [tasks, propTotalWeeks]);

  const weekWidth = 32;

  return (
    <div className={cn("overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700", className)}>
      <div className="min-w-[600px]">
        {/* Header */}
        <div className="flex border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
          <div className="w-48 shrink-0 border-r border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-400">
            Etapa
          </div>
          <div className="flex flex-1">
            {Array.from({ length: totalWeeks }, (_, i) => (
              <div
                key={i}
                className="flex shrink-0 items-center justify-center border-r border-slate-200 py-2 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400"
                style={{ width: weekWidth }}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
        {/* Rows */}
        {tasks.map((task, index) => {
          const width = (task.endWeek - task.startWeek) * weekWidth;
          const left = (task.startWeek - 1) * weekWidth;
          return (
            <motion.div
              key={task.id}
              className="flex border-b border-slate-100 dark:border-slate-700/50"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="w-48 shrink-0 border-r border-slate-200 px-3 py-2.5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300">
                {task.name}
              </div>
              <div
                className="relative py-2 pr-2"
                style={{ width: totalWeeks * weekWidth }}
              >
                <div
                  className="relative h-8 overflow-hidden rounded-md bg-primary-100 dark:bg-primary-900/40"
                  style={{ marginLeft: left, width, minWidth: 24 }}
                >
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-md bg-primary-500 dark:bg-primary-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${task.progress}%` }}
                    transition={{ duration: 0.8, delay: index * 0.05 }}
                    style={{ maxWidth: "100%" }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-primary-800 dark:text-primary-200">
                    {task.progress}%
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
        {/* Legend: weeks */}
        <div className="flex border-t border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
          <div className="w-48 shrink-0 border-r border-slate-200 px-3 py-1.5 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Semanas
          </div>
          <div className="flex flex-1 py-1.5 text-center text-xs text-slate-500 dark:text-slate-400">
            1 a {totalWeeks} semanas
          </div>
        </div>
      </div>
    </div>
  );
}
