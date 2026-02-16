"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Cloud, ArrowRight, TrendingUp, Shield, Zap } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DashboardCostChart,
  DashboardScalabilityChart,
  DashboardComplexityChart,
  DashboardSecurityChart,
} from "@/components/charts/DashboardCharts";
import { scenariosData } from "@/data/scenarios";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  return (
    <div id="export-area" className="space-y-8">
      {/* Hero - fundo sólido no dark para garantir contraste */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-slate-200 bg-gradient-to-br from-primary-50 to-accent-50 p-8 dark:border-slate-600 dark:from-slate-800 dark:to-slate-900 dark:bg-slate-800"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-slate-900 md:text-3xl dark:text-white dark:[color:white]">
              Soluções de Computação em Nuvem
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-300 dark:[color:rgb(203_213_225)]">
              Exercício 01 – Análise e proposta de arquitetura para três
              cenários corporativos.
            </p>
          </div>
          <Cloud className="h-16 w-16 shrink-0 text-primary-500 dark:text-primary-400 dark:[color:rgb(96_165_250)]" />
        </div>
      </motion.section>

      {/* KPI Cards - tamanho uniforme */}
      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {[
          {
            label: "Cenários",
            value: "3",
            icon: Cloud,
            color: "text-primary-600 dark:text-primary-400",
          },
          {
            label: "Modelos",
            value: "PaaS, IaaS, SaaS",
            icon: TrendingUp,
            color: "text-accent-600 dark:text-accent-400",
          },
          {
            label: "Foco",
            value: "Escalabilidade",
            icon: Zap,
            color: "text-amber-600 dark:text-amber-400",
          },
          {
            label: "Segurança",
            value: "Alta",
            icon: Shield,
            color: "text-emerald-600 dark:text-emerald-400",
          },
        ].map((kpi) => (
          <motion.div key={kpi.label} variants={item} className="min-h-[100px]">
            <Card className="flex h-full min-h-[100px] items-center gap-4">
              <div
                className={`shrink-0 rounded-lg bg-slate-100 p-3 dark:bg-slate-700 ${kpi.color}`}
              >
                <kpi.icon className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </p>
                <p className="break-words text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {kpi.value}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.section>

      {/* Gráficos comparativos */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
          Comparativo entre cenários
        </h2>
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 sm:[grid-template-columns:repeat(2,minmax(0,1fr))] 2xl:grid-cols-4 2xl:[grid-template-columns:repeat(4,minmax(0,1fr))] [&>div]:min-w-0">
          <DashboardCostChart />
          <DashboardScalabilityChart />
          <DashboardComplexityChart />
          <DashboardSecurityChart />
        </div>
      </motion.section>

      {/* Cards dos cenários */}
      <motion.section variants={container} initial="hidden" animate="show">
        <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
          Cenários
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {scenariosData.map((scenario, index) => (
            <motion.div key={scenario.id} variants={item}>
              <Link href={`/cenario-0${index + 1}`} className="block h-full">
                <Card className="flex h-full flex-col transition-shadow hover:shadow-md">
                  <CardHeader className="flex flex-row items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg">
                        {scenario.title}
                      </CardTitle>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {scenario.subtitle}
                      </p>
                    </div>
                    <span className="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-900/50 dark:text-primary-300">
                      {scenario.model}
                    </span>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="line-clamp-3 text-sm text-slate-600 dark:text-slate-400">
                      {scenario.scope}
                    </p>
                    <span className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-transparent px-4 text-sm font-medium transition-colors hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800">
                      Ver solução completa
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
