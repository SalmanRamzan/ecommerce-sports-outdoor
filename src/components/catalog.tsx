"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/cart";
import { toggleCompare, useCompare } from "@/lib/discovery";
import { categories, money, products, type Product } from "@/lib/store";

const priceCeiling = Math.ceil(Math.max(...products.map((item) => item.price)) / 25) * 25;
type Sort = "featured" | "price-asc" | "price-desc" | "name" | "savings";

function ProductCard({ product, onQuickView }: { product: Product; onQuickView: (product: Product) => void }) {
  const wished = useWishlist().includes(product.slug);
  const compared = useCompare().includes(product.slug);
  const [added, setAdded] = useState(false);
  return <article className="group min-w-0">
    <div className="product-media relative aspect-[4/5] overflow-hidden bg-[var(--brand-soft)]">
      <Link href={`/product/${product.slug}`} className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--brand-accent)]" aria-label={`View ${product.name}`}>
        <Image src={product.image} alt={product.name + " sample product image"} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none" />
      </Link>
      {product.badge && <Badge className="absolute left-3 top-3 rounded-none border-0 bg-[var(--brand-paper)] px-3 py-1 text-[11px] font-medium text-[var(--brand-ink)] shadow-none">{product.badge}</Badge>}
      <button type="button" onClick={() => toggleWishlist(product.slug)} className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-[var(--brand-paper)] text-[var(--brand-ink)] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]" aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={wished}><Heart className={`size-4 ${wished ? "fill-current" : ""}`} /></button>
      <button type="button" onClick={() => onQuickView(product)} className="absolute inset-x-3 bottom-3 hidden min-h-11 items-center justify-center gap-2 bg-[var(--brand-paper)] px-4 text-sm font-semibold text-[var(--brand-ink)] shadow-sm transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)] sm:flex sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">Quick view <ArrowRight className="size-4" /></button>
    </div>
    <div className="pt-4">
      <p className="text-xs font-medium opacity-60">{categories.find((item) => item.slug === product.category)?.name}</p>
      <Link href={`/product/${product.slug}`} className="mt-1 block text-base font-semibold leading-snug underline-offset-4 hover:underline">{product.name}</Link>
      <div className="mt-2 flex items-center gap-2 text-sm"><span className="font-semibold">{money(product.price)}</span>{product.oldPrice && <span className="opacity-50 line-through">{money(product.oldPrice)}</span>}</div>
      <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
        <Button onClick={() => { addToCart(product.slug); setAdded(true); window.setTimeout(() => setAdded(false), 1800); }} variant="outline" className="h-11 min-w-0 rounded-none border-current/25 bg-transparent px-2 text-xs font-semibold hover:bg-[var(--brand-ink)] hover:text-[var(--brand-paper)] sm:text-sm"><ShoppingBag className="mr-1 size-4" /> {added ? "Added to bag" : "Add to bag"}</Button>
        <Button onClick={() => onQuickView(product)} variant="outline" className="h-11 rounded-none border-current/25 bg-transparent px-3 text-xs sm:hidden" aria-label={`Quick view ${product.name}`}>View</Button>
      </div>
      <button type="button" onClick={() => toggleCompare(product.slug)} aria-pressed={compared} className="mt-2 min-h-9 text-xs font-medium underline underline-offset-4">{compared ? "Remove from compare" : "Add to compare"}</button>
    </div>
  </article>;
}

export function ProductGrid({ items = products, limit }: { items?: Product[]; limit?: number }) {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [quickAdded, setQuickAdded] = useState(false);
  return <>
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">{(limit ? items.slice(0, limit) : items).map((item) => <ProductCard key={item.slug} product={item} onQuickView={(product) => { setQuickView(product); setQuickAdded(false); }} />)}</div>
    <Sheet open={Boolean(quickView)} onOpenChange={(open) => { if (!open) setQuickView(null); }}>
      <SheetContent side="right" className="w-full max-w-lg gap-0 overflow-y-auto border-l border-current/10 bg-[var(--brand-paper)] p-0 text-[var(--brand-ink)] sm:w-[440px]">
        {quickView && <>
          <div className="relative aspect-[4/3] bg-[var(--brand-soft)]"><Image src={quickView.image} alt={quickView.name + " sample product image"} fill sizes="440px" className="object-cover" /></div>
          <div className="p-7 sm:p-9">
            <SheetHeader className="p-0 text-left"><p className="text-xs font-medium opacity-60">{categories.find((item) => item.slug === quickView.category)?.name}</p><SheetTitle className="display-type mt-2 text-4xl leading-tight text-[var(--brand-ink)]">{quickView.name}</SheetTitle><SheetDescription className="sr-only">Quick view for {quickView.name}</SheetDescription></SheetHeader>
            <p className="mt-4 text-lg font-semibold">{money(quickView.price)}</p><p className="mt-6 text-sm leading-7 opacity-70">{quickView.description}</p><p className="mt-3 text-xs opacity-55">Sample product. No real order is placed.</p>
            <Button onClick={() => { addToCart(quickView.slug); setQuickAdded(true); }} className="mt-8 h-12 w-full rounded-none bg-[var(--brand-ink)] text-[var(--brand-paper)] hover:opacity-85"><ShoppingBag className="mr-2 size-4" />{quickAdded ? "Added to bag" : "Add to bag"}</Button>
            <Link href={`/product/${quickView.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">View full details <ArrowRight className="size-4" /></Link>
          </div>
        </>}
      </SheetContent>
    </Sheet>
  </>;
}

type FilterProps = {
  category?: string;
  selected: string[];
  setSelected: (items: string[]) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  onSale: boolean;
  setOnSale: (value: boolean) => void;
  wishlistOnly: boolean;
  setWishlistOnly: (value: boolean) => void;
};

function FilterControls({ category, selected, setSelected, maxPrice, setMaxPrice, onSale, setOnSale, wishlistOnly, setWishlistOnly }: FilterProps) {
  return <div className="space-y-8">
    {!category && <fieldset><legend className="text-sm font-semibold">Categories</legend><div className="mt-4 space-y-3">{categories.map((item) => <label key={item.slug} className="flex min-h-8 cursor-pointer items-center justify-between gap-3 text-sm"><span className="flex items-center gap-3"><Checkbox checked={selected.includes(item.slug)} onCheckedChange={(checked) => setSelected(checked ? [...selected, item.slug] : selected.filter((value) => value !== item.slug))} />{item.name}</span><span className="text-xs opacity-50">{products.filter((product) => product.category === item.slug).length}</span></label>)}</div></fieldset>}
    <fieldset className="border-t border-current/15 pt-6"><legend className="text-sm font-semibold">Price</legend><div className="mt-4 flex justify-between text-sm"><span>Up to</span><strong>{money(maxPrice)}</strong></div><input type="range" min="25" max={priceCeiling} step="25" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="mt-4 w-full accent-[var(--brand-accent)]" aria-label="Maximum price" /></fieldset>
    <fieldset className="space-y-3 border-t border-current/15 pt-6"><legend className="text-sm font-semibold">More ways to browse</legend><label className="flex min-h-9 cursor-pointer items-center gap-3 text-sm"><Checkbox checked={onSale} onCheckedChange={(checked) => setOnSale(Boolean(checked))} />On sale</label><label className="flex min-h-9 cursor-pointer items-center gap-3 text-sm"><Checkbox checked={wishlistOnly} onCheckedChange={(checked) => setWishlistOnly(Boolean(checked))} />Saved items</label></fieldset>
  </div>;
}

export function ShopCatalog({ category, initialQuery = "" }: { category?: string; initialQuery?: string }) {
  const wishlist = useWishlist();
  const [search, setSearch] = useState(initialQuery);
  const [sort, setSort] = useState<Sort>("featured");
  const [selected, setSelected] = useState<string[]>(category ? [category] : []);
  const [maxPrice, setMaxPrice] = useState(priceCeiling);
  const [onSale, setOnSale] = useState(false);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = products.filter((item) => (!category || item.category === category) && (selected.length === 0 || selected.includes(item.category)) && item.price <= maxPrice && (!onSale || Boolean(item.oldPrice)) && (!wishlistOnly || wishlist.includes(item.slug)) && (!query || `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query)));
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "savings") list.sort((a, b) => ((b.oldPrice || b.price) - b.price) - ((a.oldPrice || a.price) - a.price));
    return list;
  }, [category, maxPrice, onSale, search, selected, sort, wishlist, wishlistOnly]);
  const clearFilters = () => { setSearch(""); setSelected(category ? [category] : []); setMaxPrice(priceCeiling); setOnSale(false); setWishlistOnly(false); setSort("featured"); };
  const hasFilters = Boolean(search || selected.length > (category ? 1 : 0) || maxPrice < priceCeiling || onSale || wishlistOnly);
  const controls = { category, selected, setSelected, maxPrice, setMaxPrice, onSale, setOnSale, wishlistOnly, setWishlistOnly };
  return <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
    <aside className="hidden lg:block"><div className="sticky top-28 border-t border-current/15 pt-6"><h2 className="mb-7 flex items-center gap-2 text-sm font-semibold"><SlidersHorizontal className="size-4" /> Refine your search</h2><FilterControls {...controls} />{hasFilters && <button onClick={clearFilters} className="mt-7 inline-flex min-h-10 items-center gap-1 text-sm font-medium underline underline-offset-4"><X className="size-3.5" /> Clear filters</button>}</div></aside>
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-current/15 pt-5">
        <div><p className="text-sm font-semibold">{filtered.length} {filtered.length === 1 ? "piece" : "pieces"}</p><p className="mt-1 text-xs opacity-60">Thoughtfully selected for this collection</p></div>
        <div className="flex items-center gap-3">
          <Sheet><SheetTrigger render={<Button variant="outline" className="h-10 rounded-none border-current/20 bg-transparent lg:hidden" />}><SlidersHorizontal className="mr-2 size-4" /> Filters</SheetTrigger><SheetContent side="left" className="w-[min(90vw,380px)] overflow-y-auto bg-[var(--brand-paper)] p-6 text-[var(--brand-ink)]"><SheetHeader className="p-0"><SheetTitle className="text-xl text-[var(--brand-ink)]">Filters</SheetTitle><SheetDescription className="text-sm opacity-60">Refine the collection.</SheetDescription></SheetHeader><FilterControls {...controls} />{hasFilters && <button onClick={clearFilters} className="text-sm font-semibold underline underline-offset-4">Clear filters</button>}<SheetClose className="mt-auto min-h-11 bg-[var(--brand-ink)] px-5 text-sm font-semibold text-[var(--brand-paper)]">Show {filtered.length} products</SheetClose></SheetContent></Sheet>
          <label className="flex items-center gap-2 text-xs font-medium">Sort <select value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="h-10 max-w-41 border border-current/20 bg-transparent px-2 text-xs sm:max-w-none sm:px-3 sm:text-sm"><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A to Z</option><option value="savings">Best savings</option></select></label>
        </div>
      </div>
      <div className="relative mt-5"><Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 opacity-55" aria-hidden="true" /><Input value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search products" placeholder="Search this collection" className="h-12 rounded-none border-current/20 bg-transparent pl-11" /></div>
      {hasFilters && <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Active filters">{search && <button onClick={() => setSearch("")} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-current/20 px-3 text-xs">Search: {search} <X className="size-3" /></button>}{!category && selected.map((slug) => <button key={slug} onClick={() => setSelected(selected.filter((item) => item !== slug))} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-current/20 px-3 text-xs">{categories.find((item) => item.slug === slug)?.name} <X className="size-3" /></button>)}{onSale && <button onClick={() => setOnSale(false)} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-current/20 px-3 text-xs">On sale <X className="size-3" /></button>}{wishlistOnly && <button onClick={() => setWishlistOnly(false)} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-current/20 px-3 text-xs">Saved <X className="size-3" /></button>}{maxPrice < priceCeiling && <button onClick={() => setMaxPrice(priceCeiling)} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-current/20 px-3 text-xs">Up to {money(maxPrice)} <X className="size-3" /></button>}<button onClick={clearFilters} className="min-h-9 px-2 text-xs font-semibold underline underline-offset-4">Clear all</button></div>}
      <div className="mt-8">{filtered.length ? <ProductGrid items={filtered} /> : <div className="grid min-h-80 place-items-center border border-current/15 px-5 text-center"><div><p className="display-type text-3xl">Nothing matches yet.</p><p className="mt-3 text-sm opacity-65">Try a wider price range or clear a filter.</p><Button onClick={clearFilters} variant="outline" className="mt-6 rounded-none border-current/25 bg-transparent">Clear filters</Button></div></div>}</div>
    </section>
  </div>;
}
