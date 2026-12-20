import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/catalog";
import { type Product, store } from "@/lib/store";

export function CollectionPage({ title, intro, items }: { title: string; intro: string; items: Product[] }) {
  return <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
    <Link href="/shop" className="inline-flex min-h-10 items-center gap-2 text-sm opacity-70 hover:opacity-100"><ArrowLeft className="size-4" /> All products</Link>
    <div className="mb-12 mt-10 flex flex-wrap items-end justify-between gap-6 border-b border-current/15 pb-9"><div><p className="text-xs font-semibold uppercase tracking-[.17em] opacity-55">{store.brand} · {store.niche}</p><h1 className="display-type mt-4 text-5xl leading-tight sm:text-7xl">{title}</h1><p className="mt-5 max-w-xl text-base leading-7 opacity-70">{intro}</p></div><span className="text-sm opacity-60">{items.length} sample pieces</span></div>
    {items.length ? <ProductGrid items={items} /> : <div className="border border-current/15 px-6 py-16 text-center"><h2 className="display-type text-3xl">More to discover soon.</h2><Link href="/shop" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline">Shop the full collection <ArrowRight className="size-4" /></Link></div>}
  </main>;
}
