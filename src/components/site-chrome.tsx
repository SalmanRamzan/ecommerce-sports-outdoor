"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp, Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { store } from "@/lib/store";
import { useCart, useWishlist } from "@/lib/cart";

const links = [
  { href: "/shop", label: "Shop all" },
  { href: "/collections", label: "Collections" },
  { href: "/product-finder", label: "Find your fit" },
  { href: "/new-arrivals", label: "New arrivals" },
  { href: "/sale", label: "Sale" },
  { href: "/about", label: "Our story" },
];
export function SiteHeader() {
  const cart = useCart();
  const wish = useWishlist();
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  return (
    <>
      <div className="announcement px-4 py-2 text-center text-[11px] font-medium tracking-wide sm:text-xs">
        Demo storefront · Explore the collection, cart, and checkout with sample data
      </div>
      <header className="site-header sticky top-0 z-40 border-b border-current/10 bg-[var(--brand-paper)]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation" />}><Menu className="size-5" /></SheetTrigger>
              <SheetContent side="left" className="bg-[var(--brand-paper)] p-8">
                <SheetTitle className="brand-mark text-2xl">{store.brand}</SheetTitle>
                <nav className="mt-10 flex flex-col gap-5 text-xl">
                  <Link href="/" className="hover:opacity-60">Home</Link>
                  {links.map((link) => <Link key={link.href} href={link.href} className="hover:opacity-60">{link.label}</Link>)}
                  <Link href="/contact" className="hover:opacity-60">Contact</Link>
                  <Link href="/admin" className="hover:opacity-60">Admin demo</Link>
                  <Link href="/auth/login" className="hover:opacity-60">Account</Link>
                </nav>
              </SheetContent>
            </Sheet>
            <Link href="/" className="brand-mark whitespace-nowrap text-xl font-semibold tracking-tight sm:text-2xl" aria-label={store.brand + " home"}>{store.brand}</Link>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium lg:flex" aria-label="Primary">
            {links.map((link) => <Link key={link.href} href={link.href} className="hover:opacity-55">{link.label}</Link>)}
            <Link href="/auth/login" className="hover:opacity-55">Account</Link>
          </nav>
          <div className="flex items-center gap-1 sm:gap-3">
            <form action="/search" className="hidden items-center gap-2 border-b border-current/20 xl:flex">
              <Search className="size-4" aria-hidden />
              <Input name="q" aria-label="Search products" placeholder="Search the edit" className="h-9 w-32 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0" />
            </form>
            <Link href="/search" className="rounded-full p-2 hover:bg-black/5 xl:hidden" aria-label="Search products"><Search className="size-5" /></Link>
            <Link href="/wishlist" className="relative rounded-full p-2 hover:bg-black/5" aria-label={"Wishlist with " + wish.length + " items"}>
              <Heart className="size-5" />
              {wish.length > 0 && <span className="count-dot">{wish.length}</span>}
            </Link>
            <Link href="/cart" className="relative rounded-full p-2 hover:bg-black/5" aria-label={"Cart with " + count + " items"}>
              <ShoppingBag className="size-5" />
              {count > 0 && <span className="count-dot">{count}</span>}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
export function SiteFooter() {
  const groups = [
    { heading: "Shop", links: [["All products","/shop"],["Collections","/collections"],["New arrivals","/new-arrivals"],["Sale edit","/sale"],["Featured favourites","/best-sellers"],["Gift ideas","/gifts"]] },
    { heading: "Explore", links: [["Our story","/about"],["Product finder","/product-finder"],["Journal","/journal"],["Recently viewed","/recently-viewed"],["Compare","/compare"],["Wishlist","/wishlist"],["Admin demo","/admin"]] },
    { heading: "Help", links: [["Help center","/help"],["Contact","/contact"],["FAQs","/faq"],["Shipping","/legal/shipping"],["Returns","/legal/returns"],["Terms","/legal/terms"],["Privacy","/legal/privacy"]] },
  ];
  return (
    <footer className="footer-surface mt-24 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="brand-mark text-3xl font-semibold">{store.brand}</p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">{store.line}</p>
            <p className="mt-6 text-xs text-white/55">A concept storefront. Products, prices, and forms are sample content.</p>
          </div>
          {groups.map((group) => (
            <div key={group.heading}>
              <h2 className="text-sm font-semibold">{group.heading}</h2>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {group.links.map(([label,href]) => <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/20 pt-6 text-xs text-white/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {store.brand}. Concept storefront.</p>
          <p>Built with Next.js, Tailwind CSS, and shadcn/ui.</p>
        </div>
      </div>
    </footer>
  );
}
export function BackToTop() {
  const [visible,setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll",update,{passive:true});
    return () => window.removeEventListener("scroll",update);
  },[]);
  if (!visible) return null;
  return (
    <button onClick={() => window.scrollTo({top:0,behavior:"smooth"})} className="fixed bottom-5 right-5 z-50 flex size-11 items-center justify-center rounded-full bg-[var(--brand-ink)] text-white shadow-lg" aria-label="Back to top">
      <ArrowUp className="size-5" />
    </button>
  );
}
export function Newsletter() {
  const [submitted,setSubmitted] = useState(false);
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="newsletter-panel grid gap-8 px-7 py-12 sm:px-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-sm font-semibold">The good stuff, occasionally.</p>
          <h2 className="display-type mt-3 text-3xl leading-tight sm:text-5xl">A little inspiration for your inbox.</h2>
          <p className="mt-4 max-w-lg text-sm opacity-70">New arrivals, thoughtful edits, and stories from {store.brand}. This demo does not send emails.</p>
        </div>
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="join w-full max-w-md">
          <Input type="email" required aria-label="Email for newsletter" placeholder="Your email address" className="join-item h-12 min-w-0 flex-1 rounded-none border-current/20 bg-white" />
          <Button type="submit" className="join-item h-12 rounded-none bg-[var(--brand-ink)] px-5 text-white hover:opacity-80" aria-label="Join newsletter">
            {submitted ? "Added (demo)" : "Join"} <ArrowRight className="ml-2 size-4" />
          </Button>
        </form>
      </div>
    </section>
  );
}
