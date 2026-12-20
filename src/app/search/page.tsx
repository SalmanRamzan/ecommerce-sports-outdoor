import type { Metadata } from "next";
import { ShopCatalog } from "@/components/catalog";
export const metadata: Metadata = { title: "Search products" };
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) { const { q } = await searchParams; return <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24"><h1 className="display-type text-6xl sm:text-7xl">Find your next favourite.</h1><p className="mb-12 mt-5 max-w-xl text-base leading-7 opacity-70">Search the sample catalog, then refine the results with category, price, and availability filters.</p><ShopCatalog initialQuery={q || ""} /></main>; }
