import type { Metadata } from "next";
import { ShopCatalog } from "@/components/catalog";
import { store } from "@/lib/store";

export const metadata: Metadata = { title: "Shop all", description: "Explore every sample product in the " + store.brand + " collection." };
export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <p className="text-sm opacity-60">{store.niche}</p>
      <h1 className="display-type mt-3 text-5xl sm:text-7xl">The whole collection.</h1>
      <p className="mb-12 mt-5 max-w-xl text-base leading-7 opacity-65">Find something worth making room for. Browse the sample collection, refine your search, and save what catches your eye.</p>
      <ShopCatalog initialQuery={q || ""} />
    </main>
  );
}
