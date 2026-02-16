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

const scenario = scenariosData[0];

const sectionMotion = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

export default function Cenario01Page() {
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

        {/* Definição do Escopo */}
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

        {/* Justificativa e Modelo */}
        <motion.section {...sectionMotion}>
          <Card>
            <CardHeader>
              <CardTitle>Justificativa da Arquitetura de Nuvem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>{scenario.justification}</p>
              <div className="rounded-lg border border-primary-200 bg-primary-50 p-4 dark:border-primary-800 dark:bg-primary-900/20">
                <p className="text-sm font-medium text-primary-800 dark:text-primary-200">
                  Modelo escolhido: {scenario.model}
                </p>
                <p className="mt-1 text-sm text-primary-700 dark:text-primary-300">
                  {scenario.modelDescription}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Arquitetura Técnica */}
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

        {/* Gráficos */}
        <div className="grid gap-6 lg:grid-cols-2">
          <BarComparisonChart data={scenario} />
          <LineGrowthChart data={scenario} />
        </div>
        <motion.section {...sectionMotion}>
          <RadarCriteriaChart data={scenario} />
        </motion.section>

        {/* Plano de Implementação */}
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

        {/* Migração de Dados */}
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

        {/* Benefícios Esperados */}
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

        {/* Planejamento - Gantt */}
        <motion.section {...sectionMotion}>
          <Card>
            <CardHeader>
              <CardTitle>Planejamento – Cronograma de Migração</CardTitle>
            </CardHeader>
            <CardContent>
              <GanttChart tasks={scenario.ganttTasks} totalWeeks={14} />
            </CardContent>
          </Card>
        </motion.section>
    </div>
  );
}
