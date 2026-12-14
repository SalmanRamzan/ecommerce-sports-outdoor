"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { clearCart, detailedCart, useCart } from "@/lib/cart";
import { money } from "@/lib/store";

export default function CheckoutPage() {
  const lines = detailedCart(useCart());
  const [done,setDone] = useState(false);
  const subtotal = lines.reduce((sum,line) => sum+line.product.price*line.quantity,0);
  if (done) return <main className="mx-auto grid min-h-[60vh] max-w-2xl place-items-center px-5 text-center"><div><CheckCircle2 className="mx-auto size-12 text-[var(--brand-accent)]" /><h1 className="display-type mt-6 text-5xl">Demo complete.</h1><p className="mt-5 leading-7 opacity-65">You explored the checkout experience. No order was placed, no payment was collected, and no personal information was sent.</p><Button render={<Link href="/shop" />} className="mt-8 rounded-none bg-[var(--brand-ink)] text-white">Return to shop</Button></div></main>;
  if (!lines.length) return <main className="mx-auto max-w-7xl px-5 py-20 text-center"><h1 className="display-type text-5xl">Your bag is empty.</h1><Link href="/shop" className="mt-7 inline-block underline">Browse products</Link></main>;
  return (
    <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <Link href="/cart" className="inline-flex items-center gap-2 text-sm opacity-65 hover:opacity-100"><ArrowLeft className="size-4" /> Back to bag</Link>
      <h1 className="display-type mt-6 text-5xl sm:text-7xl">Checkout preview.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 opacity-65">This is a frontend-only demo. Form details stay in your browser and are discarded when you leave this page.</p>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_340px]">
        <form onSubmit={(event) => {event.preventDefault();clearCart();setDone(true);}} className="space-y-9">
          <section><h2 className="mb-5 text-xl font-semibold">Contact</h2><label className="text-sm">Email address<Input type="email" required autoComplete="email" className="mt-2 h-12 rounded-none bg-white" placeholder="you@example.com" /></label></section>
          <section><h2 className="mb-5 text-xl font-semibold">Delivery details</h2><div className="grid gap-5 sm:grid-cols-2"><label className="text-sm">First name<Input required autoComplete="given-name" className="mt-2 h-12 rounded-none bg-white" /></label><label className="text-sm">Last name<Input required autoComplete="family-name" className="mt-2 h-12 rounded-none bg-white" /></label><label className="text-sm sm:col-span-2">Address<Input required autoComplete="street-address" className="mt-2 h-12 rounded-none bg-white" /></label><label className="text-sm">City<Input required autoComplete="address-level2" className="mt-2 h-12 rounded-none bg-white" /></label><label className="text-sm">Postal code<Input required autoComplete="postal-code" className="mt-2 h-12 rounded-none bg-white" /></label></div></section>
          <div className="border-t border-current/15 pt-7"><p className="flex items-center gap-2 text-sm"><LockKeyhole className="size-4" /> Payment is disabled in this demo.</p><Button type="submit" className="mt-6 h-12 w-full rounded-none bg-[var(--brand-ink)] text-white sm:w-auto sm:px-12">Complete demo checkout</Button></div>
        </form>
        <aside className="h-fit bg-[var(--brand-soft)] p-7"><h2 className="text-lg font-semibold">Your sample order</h2><div className="mt-6 space-y-4">{lines.map(({product,quantity}) => <div key={product.slug} className="flex justify-between gap-4 text-sm"><span>{product.name} × {quantity}</span><strong>{money(product.price*quantity)}</strong></div>)}</div><div className="mt-6 flex justify-between border-t border-current/20 pt-5 font-semibold"><span>Subtotal</span><span>{money(subtotal)}</span></div><p className="mt-4 text-xs opacity-60">No payment or shipping occurs.</p></aside>
      </div>
    </main>
  );
}
