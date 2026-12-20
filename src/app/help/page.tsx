import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleHelp, Mail, Package, RotateCcw, ShieldCheck } from "lucide-react";
import { store } from "@/lib/store";

export const metadata: Metadata = { title: "Help center", description: `Browse help and policy information for the ${store.brand} storefront demo.` };

const topics = [
  { href: "/faq", icon: CircleHelp, title: "Frequently asked questions", text: "How this sample storefront works, including the cart and checkout preview." },
  { href: "/legal/shipping", icon: Package, title: "Shipping", text: "See the sample shipping policy layout and delivery information." },
  { href: "/legal/returns", icon: RotateCcw, title: "Returns", text: "Review the sample returns and exchanges information." },
  { href: "/legal/privacy", icon: ShieldCheck, title: "Privacy", text: "Understand what this frontend demo does with browser data." },
  { href: "/contact", icon: Mail, title: "Contact", text: "Explore the contact page and its sample form." },
];

export default function Page() {
  return <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
    <p className="text-xs font-semibold uppercase tracking-[.18em] opacity-55">{store.brand} / Support</p>
    <h1 className="display-type mt-4 text-5xl sm:text-7xl">How can we help?</h1>
    <p className="mt-5 max-w-2xl text-base leading-7 opacity-70">Find answers, browse policies, and explore the contact flow. This is a concept store, so orders and payments are never processed.</p>
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{topics.map((topic) => <Link key={topic.href} href={topic.href} className="group flex min-h-58 flex-col border border-current/15 p-7 transition-colors hover:bg-[var(--brand-soft)]"><topic.icon className="size-6" strokeWidth={1.5} aria-hidden /><h2 className="mt-7 text-lg font-semibold">{topic.title}</h2><p className="mt-3 text-sm leading-6 opacity-65">{topic.text}</p><ArrowRight className="mt-auto size-5 self-end transition-transform group-hover:translate-x-1" aria-hidden /></Link>)}</div>
    <div className="mt-12 flex flex-wrap items-center justify-between gap-5 bg-[var(--brand-soft)] p-7 sm:p-9"><div><h2 className="display-type text-3xl">Ready to keep exploring?</h2><p className="mt-2 text-sm opacity-70">Try the guided product finder for a focused edit.</p></div><Link href="/product-finder" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">Find products <ArrowRight className="size-4" /></Link></div>
  </main>;
}
