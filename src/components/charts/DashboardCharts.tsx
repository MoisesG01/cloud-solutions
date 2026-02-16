"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import type { ScenarioData } from "@/data/scenarios";
import { dashboardComparisonData } from "@/data/scenarios";

const motionCard = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

const colors = ["#2563eb", "#7c3aed", "#059669"];

export function DashboardCostChart() {
  return (
    <motion.div {...motionCard} className="min-w-0 w-full">
      <Card className="h-full flex flex-col overflow-hidden">
        <CardHeader className="shrink-0">
          <CardTitle className="text-base">Redução de custos (score)</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 min-h-0 shrink">
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboardComparisonData.costs} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-600" />
                <XAxis dataKey="name" className="text-xs" stroke="currentColor" />
                <YAxis className="text-xs" stroke="currentColor" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="valor" name="Score" fill={colors[0]} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function DashboardScalabilityChart() {
  return (
    <motion.div {...motionCard} className="min-w-0 w-full">
      <Card className="h-full flex flex-col overflow-hidden">
        <CardHeader className="shrink-0">
          <CardTitle className="text-base">Escalabilidade</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 min-h-0 shrink">
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboardComparisonData.scalability} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-600" />
                <XAxis dataKey="name" className="text-xs" stroke="currentColor" />
                <YAxis className="text-xs" stroke="currentColor" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="valor" name="Score" fill={colors[1]} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function DashboardComplexityChart() {
  return (
    <motion.div {...motionCard} className="min-w-0 w-full">
      <Card className="h-full flex flex-col overflow-hidden">
        <CardHeader className="shrink-0">
          <CardTitle className="text-base">Complexidade (menor = melhor)</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 min-h-0 shrink">
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboardComparisonData.complexity} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-600" />
                <XAxis dataKey="name" className="text-xs" stroke="currentColor" />
                <YAxis className="text-xs" stroke="currentColor" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="valor" name="Complexidade" fill={colors[2]} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function DashboardSecurityChart() {
  return (
    <motion.div {...motionCard} className="min-w-0 w-full">
      <Card className="h-full flex flex-col overflow-hidden">
        <CardHeader className="shrink-0">
          <CardTitle className="text-base">Segurança</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 min-h-0 shrink">
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboardComparisonData.security} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-600" />
                <XAxis dataKey="name" className="text-xs" stroke="currentColor" />
                <YAxis className="text-xs" stroke="currentColor" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="valor" name="Score" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
