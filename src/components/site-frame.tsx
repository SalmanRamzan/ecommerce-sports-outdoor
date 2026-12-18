"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { BackToTop, SiteFooter, SiteHeader } from "@/components/site-chrome";

export function SiteFrame({ children }: { children: ReactNode }) {
  const admin = usePathname().startsWith("/admin");
  if (admin) return <>{children}</>;
  return <><SiteHeader />{children}<SiteFooter /><BackToTop /></>;
}
