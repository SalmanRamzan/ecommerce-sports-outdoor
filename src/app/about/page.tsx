import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, store } from "@/lib/store";

export const metadata: Metadata = { title: "Our story", description: store.about };
export default function AboutPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-20 lg:px-10 lg:py-24">
        <div><p className="text-sm opacity-60">The story behind {store.brand}</p><h1 className="display-type mt-4 text-5xl leading-[1.05] sm:text-7xl">{store.slogan}</h1><p className="mt-7 text-lg leading-8 opacity-70">{store.about}</p><p className="mt-5 text-sm leading-7 opacity-60">This concept shop explores how a considered online storefront can bring a niche collection to life. The names, imagery, prices, and stories are sample content.</p><Button render={<Link href="/shop" />} className="mt-9 rounded-none bg-[var(--brand-ink)] text-white">Browse the collection <ArrowRight className="ml-2 size-4" /></Button></div>
        <div className="relative aspect-[4/5] bg-[var(--brand-soft)]"><Image src={store.hero} alt={store.niche + " editorial image"} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
      </section>
      <section className="bg-[var(--brand-soft)]/60 py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><p className="text-sm opacity-60">Our approach</p><h2 className="display-type mt-3 max-w-3xl text-4xl leading-tight sm:text-6xl">A good collection feels personal.</h2><div className="mt-12 grid gap-8 border-t border-current/20 pt-8 sm:grid-cols-3">{["Find what matters","Make space for delight","Keep it simple"].map((title,index) => <div key={title}><span className="text-sm opacity-50">0{index+1}</span><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 opacity-65">{index===0 ? "A focused edit makes the good things easier to discover." : index===1 ? "Thoughtful details help familiar products feel new again." : "Clear information and useful flows let the collection speak for itself."}</p></div>)}</div></div></section>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10"><h2 className="display-type text-4xl sm:text-5xl">Explore our world</h2><div className="mt-8 grid gap-4 sm:grid-cols-3">{categories.slice(0,3).map((category) => <Link key={category.slug} href={"/category/"+category.slug} className="group relative aspect-[4/3] overflow-hidden bg-[var(--brand-soft)]"><Image src={category.image} alt={category.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform group-hover:scale-105" /><span className="absolute bottom-5 left-5 text-2xl text-white">{category.name}</span></Link>)}</div></section>
    </main>
  );
}
