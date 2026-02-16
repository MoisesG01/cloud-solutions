"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cloud, LayoutDashboard, ShoppingBag, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/cenario-01", label: "Cenário 01 – Moda Verde", icon: ShoppingBag },
  { href: "/cenario-02", label: "Cenário 02 – Startup E-commerce", icon: ShoppingBag },
  { href: "/cenario-03", label: "Cenário 03 – Consultoria", icon: Briefcase },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col border-r border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="h-16 flex items-center gap-2 border-b border-slate-200 px-6 dark:border-slate-700">
        <Cloud className="h-8 w-8 text-primary-600 dark:text-primary-400" />
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Cloud Solutions
        </span>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {item.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
