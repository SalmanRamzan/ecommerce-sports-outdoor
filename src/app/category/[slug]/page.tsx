import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShopCatalog } from "@/components/catalog";
import { categories, categoryBySlug, store } from "@/lib/store";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  return { title: category ? category.name : "Category", description: category?.description };
}
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <nav className="text-xs opacity-60"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / {category.name}</nav>
      <p className="mt-12 text-sm opacity-60">{store.brand} collection</p>
      <h1 className="display-type mt-3 text-5xl sm:text-7xl">{category.name}</h1>
      <p className="mb-12 mt-5 max-w-xl text-base leading-7 opacity-65">{category.description} Sample pieces, thoughtfully presented.</p>
      <ShopCatalog category={slug} />
    </main>
  );
}
