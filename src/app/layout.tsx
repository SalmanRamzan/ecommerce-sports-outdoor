import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { store } from "@/lib/store";
import { SiteFooter, SiteHeader, BackToTop } from "@/components/site-chrome";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: store.brand + " | " + store.niche, template: "%s | " + store.brand },
  description: store.line + " Demo storefront with sample products.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const theme = {
    "--brand-paper": store.colors[0],
    "--brand-ink": store.colors[1],
    "--brand-accent": store.colors[2],
    "--brand-soft": store.colors[3],
  } as CSSProperties;
  return (
    <html lang="en" data-theme="light" data-tone={store.tone} style={theme}>
      <body className="min-h-screen bg-[var(--brand-paper)] text-[var(--brand-ink)]">
        <SiteHeader />
        {children}
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
