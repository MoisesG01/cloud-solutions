"use client";

import { usePathname } from "next/navigation";

export function ContentKey({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <div key={pathname}>{children}</div>;
}
