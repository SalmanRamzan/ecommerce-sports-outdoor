"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductGrid } from "@/components/catalog";
import { useWishlist } from "@/lib/cart";
import { products } from "@/lib/store";

export default function WishlistPage() {
  const slugs = useWishlist();
  const saved = products.filter((item) => slugs.includes(item.slug));
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <p className="text-sm opacity-60">Keep close</p><h1 className="display-type mt-2 text-5xl sm:text-7xl">Your wishlist.</h1>
      {saved.length ? <div className="mt-12"><ProductGrid items={saved} /></div> : <div className="mt-12 grid min-h-72 place-items-center border border-current/15 text-center"><div><Heart className="mx-auto size-8 opacity-50" /><p className="mt-5 text-xl font-medium">Nothing saved yet</p><p className="mt-2 text-sm opacity-60">Tap the heart on anything you want to revisit.</p><Link href="/shop" className="mt-6 inline-block border-b border-current pb-1 text-sm font-medium">Browse the collection</Link></div></div>}
    </main>
  );
}
