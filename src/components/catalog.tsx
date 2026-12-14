"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/cart";
import { categories, money, products, type Product } from "@/lib/store";

export function ProductCard({ product }: { product: Product }) {
  const wishlist = useWishlist();
  const wished = wishlist.includes(product.slug);
  const [added, setAdded] = useState(false);
  return (
    <Card className="group overflow-hidden rounded-none border-0 bg-transparent p-0 shadow-none">
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--brand-soft)]">
        <Link href={"/product/" + product.slug} className="absolute inset-0" aria-label={"View " + product.name}>
          <Image src={product.image} alt={product.name + " sample artwork"} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        </Link>
        {product.badge && <Badge className="absolute left-3 top-3 rounded-none bg-white text-[var(--brand-ink)]">{product.badge}</Badge>}
        <button type="button" onClick={() => toggleWishlist(product.slug)} className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white shadow-sm" aria-label={wished ? "Remove " + product.name + " from wishlist" : "Add " + product.name + " to wishlist"}>
          <Heart className={"size-4 " + (wished ? "fill-current" : "")} />
        </button>
      </div>
      <div className="pb-3 pt-4">
        <p className="text-xs opacity-55">{categories.find((item) => item.slug === product.category)?.name}</p>
        <Link href={"/product/" + product.slug} className="mt-1 block text-base font-medium hover:underline">{product.name}</Link>
        <div className="mt-2 flex items-center gap-2 text-sm">
          <span className="font-semibold">{money(product.price)}</span>
          {product.oldPrice && <span className="opacity-45 line-through">{money(product.oldPrice)}</span>}
        </div>
        <Button onClick={() => { addToCart(product.slug); setAdded(true); window.setTimeout(() => setAdded(false), 1800); }} variant="outline" className="mt-4 w-full rounded-none border-current/25 bg-transparent hover:bg-[var(--brand-ink)] hover:text-white">
          <ShoppingBag className="mr-2 size-4" /> {added ? "Added to bag" : "Add to bag"}
        </Button>
      </div>
    </Card>
  );
}

export function ProductGrid({ items = products, limit }: { items?: Product[]; limit?: number }) {
  return <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">{(limit ? items.slice(0, limit) : items).map((item) => <ProductCard key={item.slug} product={item} />)}</div>;
}

type Sort = "featured" | "price-asc" | "price-desc" | "name";
export function ShopCatalog({ category, initialQuery = "" }: { category?: string; initialQuery?: string }) {
  const [search, setSearch] = useState(initialQuery);
  const [sort, setSort] = useState<Sort>("featured");
  const [selected, setSelected] = useState<string[]>(category ? [category] : []);
  const [maxPrice, setMaxPrice] = useState(1500);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = products.filter((item) =>
      (!category || item.category === category) &&
      (selected.length === 0 || selected.includes(item.category)) &&
      item.price <= maxPrice &&
      (!query || (item.name + " " + item.description).toLowerCase().includes(query))
    );
    if (sort === "price-asc") list.sort((a,b) => a.price-b.price);
    if (sort === "price-desc") list.sort((a,b) => b.price-a.price);
    if (sort === "name") list.sort((a,b) => a.name.localeCompare(b.name));
    return list;
  }, [category, maxPrice, search, selected, sort]);
  return (
    <div className="grid gap-10 lg:grid-cols-[210px_minmax(0,1fr)]">
      <aside className="border-t border-current/15 pt-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold"><SlidersHorizontal className="size-4" /> Filters</h2>
        <div className="mt-6">
          <label htmlFor="catalog-search" className="text-xs font-medium">Search products</label>
          <Input id="catalog-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search..." className="mt-2 rounded-none bg-white" />
        </div>
        {!category && <fieldset className="mt-8 space-y-3">
          <legend className="mb-3 text-xs font-semibold">Categories</legend>
          {categories.map((item) => <label key={item.slug} className="flex cursor-pointer items-center gap-3 text-sm">
            <Checkbox checked={selected.includes(item.slug)} onCheckedChange={(checked) => setSelected(checked ? [...selected, item.slug] : selected.filter((value) => value !== item.slug))} />
            {item.name}
          </label>)}
        </fieldset>}
        <div className="mt-8">
          <label htmlFor="max-price" className="text-xs font-semibold">Maximum price: {money(maxPrice)}</label>
          <input id="max-price" type="range" min="25" max="1500" step="25" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="mt-4 w-full accent-[var(--brand-accent)]" />
        </div>
        <button onClick={() => { setSearch(""); setSelected(category ? [category] : []); setMaxPrice(1500); setSort("featured"); }} className="mt-7 text-xs underline underline-offset-4">Clear filters</button>
      </aside>
      <section>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-t border-current/15 pt-5">
          <p className="text-sm opacity-60">{filtered.length} products</p>
          <label className="flex items-center gap-3 text-xs font-medium">Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="rounded-none border border-current/20 bg-transparent px-3 py-2 text-sm">
              <option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A to Z</option>
            </select>
          </label>
        </div>
        {filtered.length ? <ProductGrid items={filtered} /> : <div className="grid min-h-80 place-items-center border border-current/10 text-center"><div><p className="text-xl font-medium">No products found</p><p className="mt-2 text-sm opacity-60">Try another search or clear the filters.</p></div></div>}
      </section>
    </div>
  );
}
