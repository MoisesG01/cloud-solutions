"use client";

import { ThemeToggle } from "./ThemeToggle";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { exportPageToPdf } from "@/lib/exportPdf";

export function Header() {
  const handleExport = () => {
    const path = typeof window !== "undefined" ? window.location.pathname : "";
    const name =
      path === "/cenario-01"
        ? "cenario-01-moda-verde.pdf"
        : path === "/cenario-02"
          ? "cenario-02-startup-ecommerce.pdf"
          : path === "/cenario-03"
            ? "cenario-03-consultoria.pdf"
            : "cloud-solutions-dashboard.pdf";
    exportPageToPdf(name);
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 dark:border-slate-700 dark:bg-slate-900">
      <div className="flex-1" />
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleExport} className="gap-2">
          <Download className="h-4 w-4" />
          Exportar PDF
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
