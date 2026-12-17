import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
    <main>
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-10"><nav className="text-xs opacity-60"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / {category.name}</nav></div>
      <section className="bg-[var(--brand-soft)]"><div className="mx-auto grid max-w-7xl lg:grid-cols-2"><div className="flex min-h-[370px] flex-col justify-center px-5 py-14 sm:px-8 lg:px-10"><p className="text-xs font-semibold uppercase tracking-[.18em] opacity-60">{store.brand} / The collection</p><h1 className="display-type mt-5 text-6xl leading-none sm:text-7xl lg:text-8xl">{category.name}</h1><p className="mt-6 max-w-md text-base leading-7 opacity-70">{category.description} Explore a focused selection for the way you live.</p><Link href="/shop" className="mt-8 w-fit border-b border-current pb-1 text-sm font-semibold">Explore all collections</Link></div><div className="relative min-h-[380px] lg:min-h-[500px]"><Image src={category.image} alt={category.name + " collection image"} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div></div></section>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24"><ShopCatalog category={slug} /></div>
    </main>
  );
}
