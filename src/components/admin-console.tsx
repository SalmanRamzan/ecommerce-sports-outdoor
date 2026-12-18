"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { z } from "zod";
import { Activity, ArrowDownToLine, ArrowLeft, ArrowRight, Boxes, ChartNoAxesCombined, Check, ChevronDown, CircleHelp, ClipboardList, ExternalLink, LayoutDashboard, Menu, Package, Plus, RotateCcw, Search, Settings2, ShoppingBag, SlidersHorizontal, Trash2, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { categories, money, products, store } from "@/lib/store";

type View = "overview" | "products" | "orders" | "customers" | "analytics" | "settings";
type Status = "Active" | "Draft";
type OrderStatus = "New" | "Packing" | "Completed" | "Cancelled";
type AdminProduct = { slug: string; name: string; category: string; price: number; stock: number; status: Status; image: string; description: string };
type AdminOrder = { id: string; customer: string; item: string; total: number; status: OrderStatus; date: string };
type AdminData = { products: AdminProduct[]; orders: AdminOrder[] };

const productSchema = z.object({
  name: z.string().trim().min(2, "Enter a product name of at least 2 characters."),
  category: z.string().refine((value) => categories.some((category) => category.slug === value), "Choose a category."),
  price: z.coerce.number<number>().positive("Price must be greater than zero."),
  stock: z.coerce.number<number>().int().min(0, "Stock cannot be negative."),
  status: z.enum(["Active", "Draft"]),
  description: z.string().trim().min(10, "Add a description of at least 10 characters."),
});
const adminDataSchema = z.object({
  products: z.array(z.object({ slug: z.string(), name: z.string(), category: z.string(), price: z.number(), stock: z.number(), status: z.enum(["Active", "Draft"]), image: z.string(), description: z.string() })),
  orders: z.array(z.object({ id: z.string(), customer: z.string(), item: z.string(), total: z.number(), status: z.enum(["New", "Packing", "Completed", "Cancelled"]), date: z.string() })),
});
const seed: AdminData = {
  products: products.map((product, index) => ({ slug: product.slug, name: product.name, category: product.category, price: product.price, stock: [24, 8, 16, 3, 19, 11, 5, 28, 9, 14, 6, 21][index] ?? 10, status: "Active", image: product.image, description: product.description })),
  orders: [0, 2, 5, 7, 9, 11].map((index, offset) => ({ id: `DEMO-${String(1048 - offset).padStart(4, "0")}`, customer: `Demo customer ${String(offset + 1).padStart(2, "0")}`, item: products[index]?.name ?? products[0].name, total: products[index]?.price ?? products[0].price, status: (["New", "Packing", "Completed", "Completed", "Cancelled", "Completed"] as OrderStatus[])[offset], date: `Dec ${17 - offset}, 2026` })),
};
const storageKey = `store-admin-demo-${store.slug}`;
const navigation: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "orders", label: "Orders", icon: ClipboardList },
  { id: "customers", label: "Customers", icon: Users },
  { id: "analytics", label: "Analytics", icon: ChartNoAxesCombined },
  { id: "settings", label: "Settings", icon: Settings2 },
];
const statusTone: Record<OrderStatus, string> = {
  New: "bg-blue-50 text-blue-800", Packing: "bg-amber-50 text-amber-800", Completed: "bg-emerald-50 text-emerald-800", Cancelled: "bg-stone-100 text-stone-600",
};

function SectionHeading({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-semibold tracking-[-.035em] text-[#14211d] sm:text-4xl">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-[#64716a]">{description}</p></div>{action}</div>;
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <div className="border-t border-[#d8ded9] pt-5"><p className="text-xs font-medium uppercase tracking-[.13em] text-[#68776e]">{label}</p><p className="mt-3 text-3xl font-semibold tabular-nums tracking-[-.04em] text-[#14211d] sm:text-4xl">{value}</p><p className="mt-2 text-xs text-[#69766e]">{detail}</p></div>;
}

export function AdminConsole() {
  const [view, setView] = useState<View>("overview");
  const [data, setData] = useState<AdminData>(seed);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const [formError, setFormError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(storageKey);
        if (saved) {
          const parsed = adminDataSchema.safeParse(JSON.parse(saved));
          if (parsed.success) setData(parsed.data);
        }
      } catch { /* A malformed local snapshot falls back to the seed. */ }
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    if (ready) window.localStorage.setItem(storageKey, JSON.stringify(data));
  }, [data, ready]);

  const activeProducts = data.products.filter((product) => product.status === "Active").length;
  const stock = data.products.reduce((sum, product) => sum + product.stock, 0);
  const sampleValue = data.orders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + order.total, 0);
  const visibleProducts = useMemo(() => data.products.filter((product) =>
    (categoryFilter === "all" || product.category === categoryFilter) &&
    (statusFilter === "all" || product.status === statusFilter) &&
    (!search || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(search.toLowerCase())),
  ), [categoryFilter, data.products, search, statusFilter]);
  const categoryTotals = categories.map((category) => ({ ...category, count: data.products.filter((product) => product.category === category.slug).length }));

  function changeView(next: View) { setView(next); setMenuOpen(false); setNotice(""); }
  function openEditor(product: AdminProduct | null) { setEditing(product); setFormError(""); setEditorOpen(true); }
  function saveProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = productSchema.safeParse(Object.fromEntries(form.entries()));
    if (!result.success) { setFormError(result.error.issues[0]?.message ?? "Check the product details."); return; }
    const values = result.data;
    const category = categories.find((item) => item.slug === values.category)!;
    const slug = editing?.slug ?? `${values.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${Date.now().toString(36)}`;
    const next: AdminProduct = { ...values, slug, image: editing?.image ?? category.image };
    setData((current) => ({ ...current, products: editing ? current.products.map((product) => product.slug === editing.slug ? next : product) : [next, ...current.products] }));
    setEditorOpen(false); setNotice(editing ? "Product changes saved in this browser." : "Demo product added in this browser.");
  }
  function removeProduct(slug: string) {
    if (!window.confirm("Remove this demo product from the local admin catalog?")) return;
    setData((current) => ({ ...current, products: current.products.filter((product) => product.slug !== slug) }));
    setNotice("Demo product removed from this browser.");
  }
  function changeOrder(id: string, status: OrderStatus) {
    setData((current) => ({ ...current, orders: current.orders.map((order) => order.id === id ? { ...order, status } : order) }));
    setNotice(`Order ${id} marked ${status.toLowerCase()} in this browser.`);
  }
  function exportData() {
    const blob = new Blob([JSON.stringify({ store: store.brand, exportedAt: new Date().toISOString(), ...data }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${store.slug}-admin-demo.json`; anchor.click();
    URL.revokeObjectURL(url);
    setNotice("Demo data exported as JSON.");
  }
  function resetData() {
    if (!window.confirm("Reset this browser’s admin demo data to the original sample?")) return;
    setData(seed); setNotice("Demo data reset to the original sample.");
  }

  const nav = <nav className="space-y-1" aria-label="Admin sections">{navigation.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => changeView(id)} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${view === id ? "bg-white text-[#14211d]" : "text-white/65 hover:bg-white/10 hover:text-white"}`} aria-current={view === id ? "page" : undefined}><Icon className="size-4" strokeWidth={1.8} />{label}</button>)}</nav>;

  return <div className="min-h-screen bg-[#f6f8f5] font-sans text-[#14211d]">
    <div className="mx-auto flex min-h-screen max-w-[1800px]">
      <aside className="sticky top-0 hidden h-screen w-[252px] shrink-0 flex-col bg-[#15231f] px-5 py-7 text-white lg:flex">
        <Link href="/" className="brand-mark text-2xl font-semibold">{store.brand}</Link><p className="mt-1 text-[11px] font-semibold uppercase tracking-[.16em] text-white/45">Commerce studio</p>
        <div className="mt-11">{nav}</div>
        <div className="mt-auto space-y-4 border-t border-white/15 pt-5"><p className="text-xs leading-5 text-white/60">Local demo workspace. Changes stay in this browser and do not update the public shop.</p><Link href="/" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium hover:text-white/65"><ArrowLeft className="size-4" /> View storefront</Link></div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex min-h-18 items-center justify-between gap-4 border-b border-[#e2e7e1] bg-[#f6f8f5]/95 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="flex items-center gap-3"><Sheet open={menuOpen} onOpenChange={setMenuOpen}><SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open admin navigation" />}><Menu className="size-5" /></SheetTrigger><SheetContent side="left" className="w-[min(86vw,300px)] border-0 bg-[#15231f] p-6 text-white"><SheetHeader className="p-0 text-left"><SheetTitle className="brand-mark text-2xl text-white">{store.brand}</SheetTitle><SheetDescription className="text-white/55">Commerce studio demo</SheetDescription></SheetHeader><div className="mt-8">{nav}</div><Link href="/" className="mt-8 inline-flex items-center gap-2 text-sm"><ArrowLeft className="size-4" /> View storefront</Link></SheetContent></Sheet><div><p className="text-sm font-semibold">{navigation.find((item) => item.id === view)?.label}</p><p className="text-xs text-[#758078]">{store.brand} · Admin demo</p></div></div>
          <div className="flex items-center gap-4"><span className="hidden items-center gap-2 rounded-full bg-[#e8eee8] px-3 py-1.5 text-xs font-semibold text-[#3c6250] sm:inline-flex"><span className="size-1.5 rounded-full bg-[#4b9c65]" /> Browser-local</span><Link href="/" className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold hover:underline">Storefront <ExternalLink className="size-3.5" /></Link></div>
        </header>
        <main className="mx-auto max-w-[1400px] px-5 py-9 sm:px-8 lg:px-10 lg:py-11">
          <div className="mb-8 flex items-start gap-3 border border-[#d8e3d8] bg-[#eef5ec] px-4 py-3 text-sm leading-6 text-[#365646]"><CircleHelp className="mt-0.5 size-4 shrink-0" /><span>This is a frontend admin demo with sample orders and customers. Catalog and status edits are saved only in this browser; they do not change the public storefront or process transactions.</span></div>
          {notice && <div role="status" className="mb-6 flex items-center justify-between gap-3 border border-[#cde2d1] bg-white px-4 py-3 text-sm text-[#2e6944]"><span className="flex items-center gap-2"><Check className="size-4" />{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss notice"><X className="size-4" /></button></div>}

          {view === "overview" && <>
            <SectionHeading title="A clear view of your store." description={`Explore the ${store.brand} catalog and sample operations in one focused workspace.`} action={<Button onClick={() => { changeView("products"); openEditor(null); }} className="h-11 rounded-lg bg-[#15231f] px-5 text-white"><Plus className="mr-2 size-4" /> Add product</Button>} />
            <div className="grid grid-cols-2 gap-5 border-y border-[#d8ded9] py-1 xl:grid-cols-4 xl:gap-6"><Metric label="Active products" value={String(activeProducts)} detail={`${data.products.length - activeProducts} drafts in the local catalog`} /><Metric label="Units in stock" value={String(stock)} detail="Illustrative inventory" /><Metric label="Demo orders" value={String(data.orders.length)} detail="Sample order queue" /><Metric label="Demo order value" value={money(sampleValue)} detail="Illustrative, no payments collected" /></div>
            <div className="mt-12 grid gap-8 xl:grid-cols-[1.45fr_.85fr]">
              <section className="bg-white p-5 sm:p-7"><div className="flex items-center justify-between"><div><h2 className="text-lg font-semibold">Recent demo orders</h2><p className="mt-1 text-xs text-[#748077]">Track the sample fulfillment queue.</p></div><button onClick={() => changeView("orders")} className="inline-flex items-center gap-1 text-xs font-semibold">View all <ArrowRight className="size-3.5" /></button></div><div className="mt-6 divide-y divide-[#e5e9e4]">{data.orders.slice(0, 4).map((order) => <div key={order.id} className="flex items-center justify-between gap-3 py-4 text-sm"><div className="min-w-0"><p className="font-semibold">{order.id}</p><p className="truncate text-xs text-[#78837a]">{order.customer} · {order.item}</p></div><div className="text-right"><p className="font-semibold tabular-nums">{money(order.total)}</p><p className="text-xs text-[#78837a]">{order.status}</p></div></div>)}</div></section>
              <section className="bg-[#eaf0e9] p-5 sm:p-7"><div className="flex items-center gap-2"><Activity className="size-5 text-[#417051]" /><h2 className="text-lg font-semibold">Inventory watch</h2></div><p className="mt-2 text-xs leading-5 text-[#69776b]">Items at 8 units or fewer in this browser.</p><div className="mt-6 space-y-3">{data.products.filter((product) => product.stock <= 8).slice(0, 5).map((product) => <div key={product.slug} className="flex items-center justify-between gap-3 border-b border-[#ced9cd] pb-3 text-sm"><span className="truncate">{product.name}</span><span className="shrink-0 font-semibold tabular-nums">{product.stock} left</span></div>)}{!data.products.some((product) => product.stock <= 8) && <p className="text-sm text-[#64716a]">No low-stock products in this demo.</p>}</div><button onClick={() => changeView("products")} className="mt-7 inline-flex min-h-10 items-center gap-2 text-sm font-semibold">Manage products <ArrowRight className="size-4" /></button></section>
            </div>
          </>}

          {view === "products" && <>
            <SectionHeading title="Products" description={`${data.products.length} items in the local ${store.brand} catalog. Create, edit, and remove demo items.`} action={<Button onClick={() => openEditor(null)} className="h-11 rounded-lg bg-[#15231f] px-5 text-white"><Plus className="mr-2 size-4" /> New product</Button>} />
            <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto_auto]"><label className="relative"><Search className="absolute left-3 top-3.5 size-4 text-[#819088]" /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" aria-label="Search products" className="h-11 rounded-lg border-[#d7dfd8] bg-white pl-10" /></label><label className="flex items-center gap-2 rounded-lg border border-[#d7dfd8] bg-white px-3 text-sm"><SlidersHorizontal className="size-4 text-[#748077]" /><select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} aria-label="Filter by category" className="h-10 min-w-35 bg-transparent outline-none"><option value="all">All categories</option>{categories.map((category) => <option key={category.slug} value={category.slug}>{category.name}</option>)}</select></label><label className="flex items-center gap-2 rounded-lg border border-[#d7dfd8] bg-white px-3 text-sm"><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status" className="h-10 min-w-27 bg-transparent outline-none"><option value="all">All statuses</option><option value="Active">Active</option><option value="Draft">Draft</option></select><ChevronDown className="size-4 text-[#748077]" /></label></div>
            <div className="overflow-x-auto bg-white"><table className="w-full min-w-[700px] text-left text-sm"><thead className="border-b border-[#e3e8e2] bg-[#fbfcfa] text-xs font-semibold uppercase tracking-[.1em] text-[#718077]"><tr><th className="px-5 py-4">Product</th><th className="px-4 py-4">Category</th><th className="px-4 py-4">Price</th><th className="px-4 py-4">Stock</th><th className="px-4 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th></tr></thead><tbody className="divide-y divide-[#edf0eb]">{visibleProducts.map((product) => <tr key={product.slug} className="hover:bg-[#fbfcfa]"><td className="px-5 py-3"><div className="flex items-center gap-3"><div className="relative size-13 shrink-0 overflow-hidden rounded-md bg-[#eff0ed]"><Image src={product.image} alt="" fill sizes="52px" className="object-cover" /></div><div><p className="font-semibold">{product.name}</p><p className="max-w-48 truncate text-xs text-[#849087]">{product.slug}</p></div></div></td><td className="px-4 py-3 text-[#5b6a60]">{categories.find((item) => item.slug === product.category)?.name ?? product.category}</td><td className="px-4 py-3 font-semibold tabular-nums">{money(product.price)}</td><td className="px-4 py-3 tabular-nums"><span className={product.stock <= 8 ? "font-semibold text-[#aa6536]" : ""}>{product.stock}</span></td><td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${product.status === "Active" ? "bg-[#e9f3e9] text-[#356245]" : "bg-[#f1f1ef] text-[#66716b]"}`}>{product.status}</span></td><td className="px-5 py-3 text-right"><button onClick={() => openEditor(product)} className="min-h-9 px-2 font-semibold text-[#315a43] hover:underline">Edit</button><button onClick={() => removeProduct(product.slug)} className="inline-flex size-9 items-center justify-center text-[#829088] hover:text-red-700" aria-label={`Remove ${product.name}`}><Trash2 className="size-4" /></button></td></tr>)}</tbody></table>{visibleProducts.length === 0 && <div className="px-5 py-16 text-center"><Boxes className="mx-auto size-7 text-[#8b998e]" /><p className="mt-3 font-semibold">No matching products</p><p className="mt-1 text-sm text-[#728077]">Clear a filter or add a new demo product.</p><button onClick={() => { setSearch(""); setCategoryFilter("all"); setStatusFilter("all"); }} className="mt-4 text-sm font-semibold underline">Clear filters</button></div>}</div>
            <p className="mt-4 text-xs text-[#79847b]">Edits appear in this admin demo only. The published shop uses its original sample catalog.</p>
          </>}

          {view === "orders" && <><SectionHeading title="Orders" description="A sample fulfillment queue. Change a status to explore the workflow; no real order exists." /><div className="overflow-x-auto bg-white"><table className="w-full min-w-[680px] text-left text-sm"><thead className="border-b border-[#e3e8e2] bg-[#fbfcfa] text-xs font-semibold uppercase tracking-[.1em] text-[#718077]"><tr><th className="px-5 py-4">Order</th><th className="px-4 py-4">Customer</th><th className="px-4 py-4">Item</th><th className="px-4 py-4">Total</th><th className="px-4 py-4">Status</th></tr></thead><tbody className="divide-y divide-[#edf0eb]">{data.orders.map((order) => <tr key={order.id}><td className="px-5 py-5"><p className="font-semibold">{order.id}</p><p className="mt-1 text-xs text-[#829087]">{order.date}</p></td><td className="px-4 py-5">{order.customer}</td><td className="px-4 py-5 text-[#637067]">{order.item}</td><td className="px-4 py-5 font-semibold tabular-nums">{money(order.total)}</td><td className="px-4 py-5"><label className={`inline-flex items-center rounded-full px-2.5 ${statusTone[order.status]}`}><select value={order.status} onChange={(event) => changeOrder(order.id, event.target.value as OrderStatus)} aria-label={`Status for ${order.id}`} className="h-9 bg-transparent text-xs font-semibold outline-none"><option value="New">New</option><option value="Packing">Packing</option><option value="Completed">Completed</option><option value="Cancelled">Cancelled</option></select><ChevronDown className="size-3" /></label></td></tr>)}</tbody></table></div></>}

          {view === "customers" && <><SectionHeading title="Customers" description="Illustrative profiles from the sample order queue. No customer data is collected by this demo." /><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{data.orders.map((order, index) => <div key={order.id} className="bg-white p-5"><div className="flex items-start justify-between gap-4"><div className="grid size-11 place-items-center rounded-full bg-[#e9efe9] text-sm font-semibold text-[#3f6850]">{String(index + 1).padStart(2, "0")}</div><span className="text-xs text-[#829087]">Sample profile</span></div><h2 className="mt-6 text-lg font-semibold">{order.customer}</h2><p className="mt-1 text-xs text-[#78857b]">{order.id} · {order.date}</p><div className="mt-6 flex justify-between border-t border-[#e8ece7] pt-4 text-sm"><span className="text-[#68776d]">Demo order value</span><strong className="tabular-nums">{money(order.total)}</strong></div></div>)}</div></>}

          {view === "analytics" && <><SectionHeading title="Analytics" description="An illustrative snapshot of this browser’s sample catalog and order statuses. These are not traffic or revenue metrics." /><div className="grid gap-6 xl:grid-cols-2"><section className="bg-white p-6 sm:p-8"><div className="flex items-center gap-2"><Boxes className="size-5 text-[#457056]" /><h2 className="text-lg font-semibold">Catalog mix</h2></div><p className="mt-2 text-xs text-[#77857b]">Products by category in the local demo.</p><div className="mt-9 space-y-6">{categoryTotals.map((category) => <div key={category.slug}><div className="mb-2 flex justify-between text-sm"><span>{category.name}</span><strong className="tabular-nums">{category.count}</strong></div><div className="h-2 rounded-full bg-[#edf1eb]"><div className="h-full rounded-full bg-[#527b5e]" style={{ width: `${data.products.length ? Math.max(4, category.count / data.products.length * 100) : 0}%` }} /></div></div>)}</div></section><section className="bg-white p-6 sm:p-8"><div className="flex items-center gap-2"><ShoppingBag className="size-5 text-[#457056]" /><h2 className="text-lg font-semibold">Order pipeline</h2></div><p className="mt-2 text-xs text-[#77857b]">Sample orders by current demo status.</p><div className="mt-9 space-y-5">{(["New", "Packing", "Completed", "Cancelled"] as OrderStatus[]).map((status) => { const count = data.orders.filter((order) => order.status === status).length; return <div key={status} className="flex items-center gap-4"><span className="w-24 text-sm">{status}</span><div className="h-7 flex-1 overflow-hidden rounded-md bg-[#edf1eb]"><div className="h-full bg-[#527b5e]" style={{ width: `${data.orders.length ? count / data.orders.length * 100 : 0}%` }} /></div><strong className="w-5 text-right text-sm tabular-nums">{count}</strong></div>; })}</div><div className="mt-10 border-t border-[#e6ebe5] pt-5 text-sm"><span className="text-[#68776d]">Illustrative order value</span><strong className="float-right tabular-nums">{money(sampleValue)}</strong></div></section></div></>}

          {view === "settings" && <><SectionHeading title="Workspace settings" description="Manage the browser-local demo snapshot for this storefront." /><div className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]"><section className="bg-white p-6 sm:p-8"><h2 className="text-lg font-semibold">Store profile</h2><p className="mt-2 text-sm text-[#6f7c72]">This profile comes from the storefront’s checked-in sample data.</p><dl className="mt-7 divide-y divide-[#e7ece6] text-sm"><div className="flex justify-between gap-5 py-4"><dt className="text-[#6d7b70]">Brand</dt><dd className="font-semibold">{store.brand}</dd></div><div className="flex justify-between gap-5 py-4"><dt className="text-[#6d7b70]">Niche</dt><dd className="font-semibold">{store.niche}</dd></div><div className="flex justify-between gap-5 py-4"><dt className="text-[#6d7b70]">Catalog</dt><dd className="font-semibold">{data.products.length} demo products</dd></div><div className="flex justify-between gap-5 py-4"><dt className="text-[#6d7b70]">Storage</dt><dd className="font-semibold">This browser only</dd></div></dl></section><section className="bg-[#eaf0e9] p-6 sm:p-8"><h2 className="text-lg font-semibold">Your demo data</h2><p className="mt-2 text-sm leading-6 text-[#69776c]">Export your local catalog and sample order statuses, or restore the starting snapshot. Neither action changes the live storefront.</p><div className="mt-8 flex flex-wrap gap-3"><Button onClick={exportData} variant="outline" className="h-11 rounded-lg border-[#9aad9b] bg-transparent"><ArrowDownToLine className="mr-2 size-4" /> Export JSON</Button><Button onClick={resetData} variant="outline" className="h-11 rounded-lg border-[#9aad9b] bg-transparent"><RotateCcw className="mr-2 size-4" /> Reset demo</Button></div></section></div></>}
        </main>
      </div>
    </div>
    <Sheet open={editorOpen} onOpenChange={setEditorOpen}><SheetContent side="right" className="w-full max-w-xl gap-0 overflow-y-auto bg-white p-0 text-[#14211d] sm:w-[520px]"><SheetHeader className="border-b border-[#e7ece7] p-6 text-left"><SheetTitle className="text-xl text-[#14211d]">{editing ? "Edit demo product" : "New demo product"}</SheetTitle><SheetDescription className="text-sm text-[#68776d]">Saved in this browser’s admin workspace only.</SheetDescription></SheetHeader><form onSubmit={saveProduct} className="space-y-5 p-6"><label className="block text-sm font-semibold">Product name<Input name="name" defaultValue={editing?.name ?? ""} required className="mt-2 h-11 rounded-lg" placeholder="e.g. Everyday essential" /></label><div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-semibold">Category<select name="category" defaultValue={editing?.category ?? categories[0].slug} className="mt-2 h-11 w-full rounded-lg border border-[#d8dfd9] bg-white px-3 text-sm">{categories.map((category) => <option key={category.slug} value={category.slug}>{category.name}</option>)}</select></label><label className="block text-sm font-semibold">Status<select name="status" defaultValue={editing?.status ?? "Draft"} className="mt-2 h-11 w-full rounded-lg border border-[#d8dfd9] bg-white px-3 text-sm"><option value="Active">Active</option><option value="Draft">Draft</option></select></label></div><div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-semibold">Price (USD)<Input name="price" type="number" min="1" step="0.01" defaultValue={editing?.price ?? ""} required className="mt-2 h-11 rounded-lg" /></label><label className="block text-sm font-semibold">Stock units<Input name="stock" type="number" min="0" step="1" defaultValue={editing?.stock ?? 0} required className="mt-2 h-11 rounded-lg" /></label></div><label className="block text-sm font-semibold">Description<textarea name="description" defaultValue={editing?.description ?? ""} required rows={5} className="mt-2 w-full rounded-lg border border-[#d8dfd9] bg-white p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#527b5e]" placeholder="Describe the item and what makes it useful." /></label><p className="text-xs leading-5 text-[#718076]">New demo products use their category image. Existing items retain their catalog image.</p>{formError && <p role="alert" className="text-sm font-medium text-red-700">{formError}</p>}<div className="flex gap-3 border-t border-[#e7ece7] pt-6"><Button type="submit" className="h-11 flex-1 rounded-lg bg-[#15231f] text-white">{editing ? "Save changes" : "Add product"}</Button><Button type="button" variant="outline" onClick={() => setEditorOpen(false)} className="h-11 rounded-lg">Cancel</Button></div></form></SheetContent></Sheet>
  </div>;
}
