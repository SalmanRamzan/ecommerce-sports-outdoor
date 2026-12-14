"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { detailedCart, setQuantity, useCart } from "@/lib/cart";
import { money } from "@/lib/store";

export default function CartPage() {
  const lines = detailedCart(useCart());
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <p className="text-sm opacity-60">Your selections</p><h1 className="display-type mt-2 text-5xl sm:text-7xl">Your bag.</h1>
      {lines.length === 0 ? <div className="mt-12 grid min-h-72 place-items-center border border-current/15 text-center"><div><ShoppingBag className="mx-auto size-8 opacity-50" /><p className="mt-5 text-xl font-medium">Your bag is empty</p><p className="mt-2 text-sm opacity-60">A good find is only a click away.</p><Button render={<Link href="/shop" />} className="mt-6 rounded-none bg-[var(--brand-ink)] text-white">Explore the shop <ArrowRight className="ml-2 size-4" /></Button></div></div> :
      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_330px]">
        <div className="divide-y divide-current/15 border-y border-current/15">
          {lines.map(({product,quantity}) => <div key={product.slug} className="flex gap-5 py-6 sm:gap-7">
            <Link href={"/product/"+product.slug} className="relative aspect-[4/5] w-25 shrink-0 bg-[var(--brand-soft)] sm:w-35"><Image src={product.image} alt={product.name} fill sizes="140px" className="object-cover" /></Link>
            <div className="flex flex-1 flex-col justify-between gap-4"><div><Link href={"/product/"+product.slug} className="text-base font-semibold hover:underline">{product.name}</Link><p className="mt-1 text-xs opacity-55">Sample product</p><p className="mt-3 text-sm font-medium">{money(product.price)}</p></div>
              <div className="flex items-center gap-5"><div className="inline-flex items-center border border-current/20"><button onClick={() => setQuantity(product.slug,quantity-1)} className="grid size-8 place-items-center" aria-label="Decrease quantity"><Minus className="size-3" /></button><span className="w-6 text-center text-xs">{quantity}</span><button onClick={() => setQuantity(product.slug,quantity+1)} className="grid size-8 place-items-center" aria-label="Increase quantity"><Plus className="size-3" /></button></div><button onClick={() => setQuantity(product.slug,0)} className="flex items-center gap-1 text-xs underline underline-offset-4"><Trash2 className="size-3" /> Remove</button></div>
            </div>
            <p className="text-sm font-semibold">{money(product.price*quantity)}</p>
          </div>)}
        </div>
        <aside className="h-fit bg-[var(--brand-soft)] p-7"><h2 className="text-lg font-semibold">Order summary</h2><div className="mt-7 flex justify-between border-b border-current/20 pb-5 text-sm"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p className="mt-5 text-xs leading-5 opacity-60">Shipping and taxes are not calculated. This is a demonstration checkout with no payment.</p><Button render={<Link href="/checkout" />} className="mt-7 h-12 w-full rounded-none bg-[var(--brand-ink)] text-white">Continue to checkout <ArrowRight className="ml-2 size-4" /></Button><Link href="/shop" className="mt-5 block text-center text-xs underline underline-offset-4">Keep shopping</Link></aside>
      </div>}
    </main>
  );
}
