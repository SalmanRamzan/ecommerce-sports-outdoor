"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/cart";
import { categories, money, type Product, store } from "@/lib/store";
import { ProductGrid } from "@/components/catalog";
import { recordRecent, toggleCompare, useCompare } from "@/lib/discovery";

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const wished = useWishlist().includes(product.slug);
  const compared = useCompare().includes(product.slug);
  useEffect(() => { recordRecent(product.slug); }, [product.slug]);
  const category = categories.find((item) => item.slug === product.category);
  return (
    <main>
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <nav className="text-xs opacity-60"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / <Link href={"/category/" + product.category}>{category?.name}</Link> / {product.name}</nav>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:px-10">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-[var(--brand-soft)]"><Image src={product.image} alt={product.name + " catalog image"} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-medium uppercase tracking-[.16em] opacity-55"><span>{store.brand} / {category?.name}</span><span>01 / 01</span></div>
          <div className="mt-7 border-l-2 border-[var(--brand-accent)] pl-5"><p className="display-type text-2xl leading-snug">An edit for the everyday.</p><p className="mt-2 text-sm leading-6 opacity-65">{store.line}</p></div>
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start lg:pt-6">
          <Link href={"/category/" + product.category} className="text-xs font-semibold uppercase tracking-[.16em] opacity-55 hover:underline">{category?.name}</Link>
          <h1 className="display-type mt-3 text-5xl leading-tight sm:text-6xl">{product.name}</h1>
          <div className="mt-5 flex items-center gap-4 text-xl"><span className="font-semibold">{money(product.price)}</span>{product.oldPrice && <span className="text-base opacity-40 line-through">{money(product.oldPrice)}</span>}{product.badge && <Badge className="rounded-none bg-[var(--brand-soft)] text-[var(--brand-ink)]">{product.badge}</Badge>}</div>
          <p className="mt-7 max-w-lg text-base leading-8 opacity-70">{product.description}</p>
          <p className="mt-4 text-xs opacity-55">Sample product for this storefront concept. No real order or payment is processed.</p>
          <div className="mt-10">
            <p className="mb-3 text-sm font-medium">Quantity</p>
            <div className="inline-flex h-12 items-center border border-current/20">
              <button onClick={() => setQuantity(Math.max(1,quantity-1))} className="grid h-full w-12 place-items-center" aria-label="Decrease quantity"><Minus className="size-4" /></button>
              <span className="w-10 text-center text-sm" aria-live="polite">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(99,quantity+1))} className="grid h-full w-12 place-items-center" aria-label="Increase quantity"><Plus className="size-4" /></button>
            </div>
          </div>
          <div className="mt-7 flex gap-3">
            <Button onClick={() => {addToCart(product.slug, quantity);setAdded(true);window.setTimeout(() => setAdded(false),1800);}} className="h-13 flex-1 rounded-none bg-[var(--brand-ink)] text-white hover:opacity-80"><ShoppingBag className="mr-2 size-4" />{added ? "Added to bag" : "Add to bag"}</Button>
            <Button onClick={() => toggleWishlist(product.slug)} variant="outline" className="h-13 w-13 rounded-none border-current/20 bg-transparent" aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}><Heart className={"size-5 "+(wished?"fill-current":"")} /></Button>
          </div>
          <button type="button" onClick={() => toggleCompare(product.slug)} className="mt-4 min-h-10 text-sm font-medium underline underline-offset-4" aria-pressed={compared}>{compared ? "Remove from comparison" : "Add to comparison"}</button>
          <Link href="/compare" className="ml-5 inline-flex min-h-10 items-center text-sm opacity-65 hover:opacity-100">View comparison</Link>
          <div className="mt-10 divide-y divide-current/15 border-y border-current/15">
            <details className="py-5" open><summary className="cursor-pointer text-sm font-semibold">Product details</summary><ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-6 opacity-65">{product.details.map((item) => <li key={item}>{item}</li>)}</ul></details>
            <details className="py-5"><summary className="cursor-pointer text-sm font-semibold">Shipping & returns</summary><p className="mt-4 text-sm leading-6 opacity-65">This demo does not ship products. See the <Link href="/legal/shipping" className="underline">sample shipping page</Link> for the intended policy layout.</p></details>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4"><Link href="/shop" className="inline-flex items-center gap-2 text-sm hover:underline"><ArrowLeft className="size-4" /> Back to shop</Link><Link href="/cart" className="inline-flex items-center gap-2 text-sm hover:underline">View bag <ArrowRight className="size-4" /></Link></div>
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <p className="text-sm opacity-55">You may also like</p><h2 className="display-type mb-10 mt-2 text-4xl sm:text-5xl">Keep exploring</h2>
        <ProductGrid items={related} />
      </section>
      <div className="sr-only">{store.brand}</div>
    </main>
  );
}
