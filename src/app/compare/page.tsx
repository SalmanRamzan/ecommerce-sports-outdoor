"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { addToCart } from "@/lib/cart";
import { toggleCompare, useCompare } from "@/lib/discovery";
import { categories, money, products } from "@/lib/store";

export default function ComparePage() {
  const selected = useCompare();
  const items = selected.map((slug) => products.find((item) => item.slug === slug)).filter((item) => item !== undefined);
  return <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
    <p className="text-xs font-semibold uppercase tracking-[.18em] opacity-60">A closer look</p>
    <h1 className="display-type mt-3 text-5xl sm:text-7xl">Compare your picks.</h1>
    <p className="mt-5 max-w-xl text-sm leading-7 opacity-70">Compare up to three sample products side by side. Your selection stays in this browser.</p>
    {items.length ? <div className="mt-12 overflow-x-auto border-t border-current/15"><div className="grid min-w-[640px] gap-5 py-7" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((item) => <article key={item.slug} className="min-w-0 border border-current/15 p-4 sm:p-6">
        <div className="flex justify-end"><button onClick={() => toggleCompare(item.slug)} className="grid size-9 place-items-center" aria-label={`Remove ${item.name} from comparison`}><X className="size-4" /></button></div>
        <Link href={`/product/${item.slug}`} className="block"><div className="relative aspect-[4/5] bg-[var(--brand-soft)]"><Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 45vw, 30vw" className="object-cover" /></div><p className="mt-5 text-xs opacity-60">{categories.find((category) => category.slug === item.category)?.name}</p><h2 className="mt-1 text-lg font-semibold">{item.name}</h2></Link>
        <p className="mt-3 text-xl font-semibold">{money(item.price)} {item.oldPrice && <span className="ml-2 text-sm font-normal opacity-50 line-through">{money(item.oldPrice)}</span>}</p>
        <p className="mt-6 min-h-24 border-t border-current/15 pt-5 text-sm leading-6 opacity-70">{item.description}</p>
        <div className="mt-4 border-t border-current/15 pt-5"><p className="text-xs font-semibold uppercase tracking-wide opacity-50">Details</p><ul className="mt-3 space-y-2 text-sm">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div>
        <Button onClick={() => addToCart(item.slug)} className="mt-7 h-11 w-full rounded-none bg-[var(--brand-ink)] text-[var(--brand-paper)]"><ShoppingBag className="mr-2 size-4" /> Add to bag</Button>
      </article>)}
    </div></div> : <div className="mt-12 border border-current/15 px-7 py-16 text-center"><h2 className="display-type text-3xl">Nothing to compare yet.</h2><p className="mt-3 text-sm opacity-65">Pick up to three products while exploring the collection.</p><Link href="/shop" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">Browse products <ArrowRight className="size-4" /></Link></div>}
  </main>;
}
