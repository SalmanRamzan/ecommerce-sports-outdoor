"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/catalog";
import { clearRecent, useRecent } from "@/lib/discovery";
import { products } from "@/lib/store";

export default function RecentlyViewedPage() {
  const recent = useRecent();
  const items = recent.map((slug) => products.find((product) => product.slug === slug)).filter((item) => item !== undefined);
  return <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
    <div className="flex flex-wrap items-end justify-between gap-5 border-b border-current/15 pb-8"><div><p className="text-xs font-semibold uppercase tracking-[.18em] opacity-55">Your browsing history</p><h1 className="display-type mt-3 text-5xl sm:text-7xl">Recently viewed.</h1><p className="mt-5 max-w-xl text-sm leading-7 opacity-70">Pick up where you left off. Viewed products are saved in this browser only.</p></div>{items.length > 0 && <button onClick={clearRecent} className="min-h-11 text-sm font-semibold underline underline-offset-4">Clear history</button>}</div>
    {items.length ? <div className="mt-10"><ProductGrid items={items} /></div> : <div className="py-20 text-center"><h2 className="display-type text-3xl">Your discovery starts here.</h2><p className="mt-3 text-sm opacity-65">Products you open will appear on this page.</p><Link href="/shop" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">Explore the shop <ArrowRight className="size-4" /></Link></div>}
  </main>;
}
