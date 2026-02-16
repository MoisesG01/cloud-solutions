"use client";

import { motion } from "framer-motion";
import { scenariosData } from "@/data/scenarios";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MermaidDiagram } from "@/components/diagram/MermaidDiagram";
import { GanttChart } from "@/components/gantt/GanttChart";
import {
  BarComparisonChart,
  LineGrowthChart,
  RadarCriteriaChart,
} from "@/components/charts/ComparisonCharts";
const scenario = scenariosData[2];

const sectionMotion = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

export default function Cenario03Page() {
  return (
    <div id="export-area" className="space-y-8 pb-8">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-2xl font-bold text-slate-900 dark:text-slate-100"
      >
        {scenario.title}
      </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-slate-600 dark:text-slate-400"
        >
          {scenario.subtitle}
        </motion.p>

        <motion.section {...sectionMotion}>
          <Card>
            <CardHeader>
              <CardTitle>Definição do Escopo</CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
              <p>{scenario.scope}</p>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section {...sectionMotion}>
          <Card>
            <CardHeader>
              <CardTitle>Justificativa da Arquitetura de Nuvem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>{scenario.justification}</p>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-900/20">
                <p className="text-sm font-medium text-emerald-800 dark:text-emerald-200">
                  Modelo escolhido: {scenario.model}
                </p>
                <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-300">
                  {scenario.modelDescription}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section {...sectionMotion}>
          <Card>
            <CardHeader>
              <CardTitle>Arquitetura Técnica</CardTitle>
            </CardHeader>
            <CardContent>
              <MermaidDiagram chart={scenario.architectureMermaid} className="min-h-[320px]" />
            </CardContent>
          </Card>
        </motion.section>

        <div className="grid gap-6 lg:grid-cols-2">
          <BarComparisonChart data={scenario} />
          <LineGrowthChart data={scenario} />
        </div>
        <motion.section {...sectionMotion}>
          <RadarCriteriaChart data={scenario} />
        </motion.section>

        <motion.section {...sectionMotion}>
          <Card>
            <CardHeader>
              <CardTitle>Plano de Implementação</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-inside list-disc space-y-2 text-slate-600 dark:text-slate-400">
                {scenario.implementation.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section {...sectionMotion}>
          <Card>
            <CardHeader>
              <CardTitle>Migração de Dados</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-inside list-disc space-y-2 text-slate-600 dark:text-slate-400">
                {scenario.migration.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section {...sectionMotion}>
          <Card>
            <CardHeader>
              <CardTitle>Benefícios Esperados</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-inside list-disc space-y-2 text-slate-600 dark:text-slate-400">
                {scenario.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section {...sectionMotion}>
          <Card>
            <CardHeader>
              <CardTitle>Planejamento – Cronograma de Migração</CardTitle>
            </CardHeader>
            <CardContent>
              <GanttChart tasks={scenario.ganttTasks} totalWeeks={8} />
            </CardContent>
          </Card>
        </motion.section>
    </div>
  );
}
