"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/catalog";
import { categories, money, products, store } from "@/lib/store";

type Budget = { label: string; min?: number; max?: number };
const budgets: Budget[] = [
  { label: "Under $50", max: 50 },
  { label: "$50–$150", max: 150, min: 50 },
  { label: "$150–$500", max: 500, min: 150 },
  { label: "$500+", min: 500 },
  { label: "Any price" },
];

export function ProductFinder() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<string | null>(null);
  const [budget, setBudget] = useState<Budget>(budgets[4]);
  const [saleOnly, setSaleOnly] = useState(false);
  const matches = useMemo(() => products.filter((item) =>
    (!category || item.category === category) &&
    (budget.min === undefined || item.price >= budget.min) &&
    (budget.max === undefined || item.price < budget.max) &&
    (!saleOnly || Boolean(item.oldPrice && item.oldPrice > item.price))
  ), [budget, category, saleOnly]);
  const reset = () => { setStep(0); setCategory(null); setBudget(budgets[4]); setSaleOnly(false); };

  return <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
    <Link href="/shop" className="inline-flex min-h-10 items-center gap-2 text-sm opacity-70 hover:opacity-100"><ArrowLeft className="size-4" /> All products</Link>
    <div className="mt-10 grid gap-10 border-b border-current/15 pb-10 lg:grid-cols-[1fr_360px] lg:items-end">
      <div><p className="text-xs font-semibold uppercase tracking-[.18em] opacity-55">The {store.brand} edit</p><h1 className="display-type mt-4 text-5xl leading-tight sm:text-7xl">Find your next favourite.</h1><p className="mt-5 max-w-xl text-base leading-7 opacity-70">Tell us what you are exploring and see matching sample products. Your choices stay in this browser.</p></div>
      <div className="bg-[var(--brand-soft)] p-6"><p className="text-xs font-semibold uppercase tracking-[.15em] opacity-55">A simpler way to browse</p><p className="mt-3 text-sm leading-7 opacity-70">Choose a collection, set a budget, then refine the edit. Every recommendation comes directly from this store&apos;s catalog.</p></div>
    </div>

    <div className="mt-12 max-w-3xl">
      <div className="flex items-center justify-between gap-5 text-xs font-semibold uppercase tracking-[.14em]"><span>Step {Math.min(step + 1, 3)} of 3</span><span className="opacity-55">{step === 0 ? "Collection" : step === 1 ? "Budget" : "Your edit"}</span></div>
      <progress className="progress mt-4 h-1.5 w-full" value={Math.min(step + 1, 3)} max="3" aria-label="Product finder progress" />

      {step === 0 && <section className="mt-11"><h2 className="display-type text-3xl sm:text-4xl">What are you looking for?</h2><p className="mt-3 text-sm opacity-65">Choose a collection, or keep your options open.</p><div className="mt-7 grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={() => setCategory(null)} aria-pressed={category === null} className={`flex min-h-20 items-center justify-between border p-5 text-left text-sm font-semibold transition-colors ${category === null ? "border-[var(--brand-ink)] bg-[var(--brand-soft)]" : "border-current/20 hover:border-current/60"}`}><span>Explore everything</span>{category === null && <Check className="size-5" aria-hidden />}</button>
        {categories.map((item) => <button key={item.slug} type="button" onClick={() => setCategory(item.slug)} aria-pressed={category === item.slug} className={`flex min-h-20 items-center justify-between border p-5 text-left text-sm font-semibold transition-colors ${category === item.slug ? "border-[var(--brand-ink)] bg-[var(--brand-soft)]" : "border-current/20 hover:border-current/60"}`}><span>{item.name}<small className="mt-1 block font-normal opacity-55">{products.filter((product) => product.category === item.slug).length} sample products</small></span>{category === item.slug && <Check className="size-5" aria-hidden />}</button>)}
      </div><Button onClick={() => setStep(1)} className="mt-8 h-12 rounded-none bg-[var(--brand-ink)] px-8 text-[var(--brand-paper)]">Continue <ArrowRight className="ml-2 size-4" /></Button></section>}

      {step === 1 && <section className="mt-11"><h2 className="display-type text-3xl sm:text-4xl">What feels like the right price?</h2><p className="mt-3 text-sm opacity-65">The prices here are sample data, with no checkout payment.</p><div className="mt-7 grid gap-3 sm:grid-cols-2">{budgets.map((item) => <button key={item.label} type="button" onClick={() => setBudget(item)} aria-pressed={budget.label === item.label} className={`flex min-h-17 items-center justify-between border p-5 text-left text-sm font-semibold transition-colors ${budget.label === item.label ? "border-[var(--brand-ink)] bg-[var(--brand-soft)]" : "border-current/20 hover:border-current/60"}`}><span>{item.label}</span>{budget.label === item.label && <Check className="size-5" aria-hidden />}</button>)}</div><div className="mt-8 flex flex-wrap gap-4"><Button onClick={() => setStep(2)} className="h-12 rounded-none bg-[var(--brand-ink)] px-8 text-[var(--brand-paper)]">See my edit <ArrowRight className="ml-2 size-4" /></Button><button onClick={() => setStep(0)} className="min-h-12 text-sm underline underline-offset-4">Back</button></div></section>}
    </div>

    {step === 2 && <section className="mt-12"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-semibold uppercase tracking-[.16em] opacity-55">Your edit · {matches.length} {matches.length === 1 ? "match" : "matches"}</p><h2 className="display-type mt-3 text-4xl sm:text-5xl">Picked for your search.</h2><p className="mt-3 text-sm opacity-65">{category ? categories.find((item) => item.slug === category)?.name : "Every collection"} · {budget.label.toLowerCase()}{saleOnly ? " · sale only" : ""}</p></div><button onClick={reset} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4"><RotateCcw className="size-4" /> Start again</button></div>
      <label className="mt-8 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-sm"><input type="checkbox" className="checkbox checkbox-sm" checked={saleOnly} onChange={(event) => setSaleOnly(event.target.checked)} /> Show sale items only</label>
      <div className="mt-8">{matches.length ? <ProductGrid items={matches} /> : <div className="border border-current/15 px-6 py-14"><h3 className="display-type text-3xl">No matches in this edit.</h3><p className="mt-3 text-sm opacity-65">Try another price range or browse the full catalog. Prices range from {money(Math.min(...products.map((item) => item.price)))} to {money(Math.max(...products.map((item) => item.price)))}.</p><div className="mt-6 flex flex-wrap gap-5"><button onClick={() => setStep(1)} className="min-h-11 text-sm font-semibold underline underline-offset-4">Change budget</button><Link href="/shop" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">Browse all products <ArrowRight className="size-4" /></Link></div></div>}</div>
    </section>}
  </main>;
}
