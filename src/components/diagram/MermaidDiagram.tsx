"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface MermaidDiagramProps {
  chart: string;
  className?: string;
}

export function MermaidDiagram({ chart, className }: MermaidDiagramProps) {
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "default",
          securityLevel: "loose",
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: "basis",
          },
        });
        const { svg: result } = await mermaid.render("mermaid-id-" + Math.random().toString(36).slice(2), chart);
        if (!cancelled) {
          setSvg(result);
          setError(null);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Erro ao renderizar diagrama");
          setSvg("");
        }
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [chart]);

  if (error) {
    return (
      <div
        className={cn(
          "flex min-h-[280px] items-center justify-center rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200",
          className
        )}
      >
        <p className="text-sm">Diagrama não disponível. Ver descrição na seção de arquitetura.</p>
      </div>
    );
  }

  if (!svg) {
    return (
      <div
        className={cn(
          "flex min-h-[280px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50",
          className
        )}
      >
        <p className="text-sm text-slate-500 dark:text-slate-400">Carregando diagrama...</p>
      </div>
    );
  }

  return (
    <div
      className={cn("overflow-auto rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800", className)}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
