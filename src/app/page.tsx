import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, PackageCheck, SearchCheck, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/catalog";
import { HeroCarousel } from "@/components/hero-carousel";
import { Newsletter } from "@/components/site-chrome";
import { categories, products, store } from "@/lib/store";

const services = [
  { icon: SearchCheck, title: "Easy to explore", text: "Thoughtful categories and filters make finding your next favourite simple." },
  { icon: PackageCheck, title: "Curated selection", text: "A focused collection designed around the details that matter." },
  { icon: ShoppingBag, title: "Try the cart", text: "Save sample items locally and explore the checkout flow without payment." },
  { icon: HeartHandshake, title: "Made for discovery", text: "A storefront concept shaped around the way people really browse." },
];

export default function Home() {
  return (
    <main>
      <HeroCarousel />
      <div className="border-b border-current/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 text-center text-[11px] font-semibold uppercase tracking-[.18em] opacity-60 sm:justify-between sm:px-8">
          <span>Discover the collection</span><span className="hidden h-px flex-1 bg-current/20 md:block" />
          {categories.slice(0, 4).map((category) => <Link href={'/category/' + category.slug} key={category.slug} className="transition-opacity hover:opacity-55">{category.name}</Link>)}
        </div>
      </div>
      <section className="mx-auto grid max-w-7xl gap-3 px-5 pt-10 sm:grid-cols-3 sm:px-8 lg:px-10">
        {[
          { href: "/new-arrivals", eyebrow: "Just added", title: "New arrivals", image: categories[0].image },
          { href: "/best-sellers", eyebrow: "The edit", title: "Featured picks", image: categories[1].image },
          { href: "/product-finder", eyebrow: "A guided edit", title: "Find your fit", image: categories[3].image },
        ].map((edit) => <Link key={edit.href} href={edit.href} className="group relative min-h-52 overflow-hidden bg-[var(--brand-soft)] text-white sm:min-h-60"><Image src={edit.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/65 to-black/5" /><div className="absolute inset-x-5 bottom-5 flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.16em] opacity-85">{edit.eyebrow}</p><h2 className="display-type mt-2 text-3xl">{edit.title}</h2></div><ArrowRight className="size-5" /></div></Link>)}
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div><p className="text-xs font-semibold uppercase tracking-[.18em] opacity-60">Discover {store.brand}</p><h2 className="display-type mt-3 text-5xl sm:text-6xl">Find your next favourite.</h2></div>
          <Link href="/shop" className="flex items-center gap-2 border-b border-current pb-1 text-sm font-medium">Shop all <ArrowRight className="size-4" /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => <Link key={category.slug} href={"/category/" + category.slug} className={"group relative overflow-hidden bg-[var(--brand-soft)] " + (index===0 ? "lg:col-span-2" : "")}>
            <div className={"relative " + (index===0 ? "aspect-[7/4]" : "aspect-[4/3]")}>
              <Image src={category.image} alt={category.name + " sample category artwork"} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white sm:bottom-7 sm:left-7 sm:right-7">
                <div><p className="text-xs font-semibold uppercase tracking-[.16em] opacity-85">Explore the edit · {products.filter((product) => product.category === category.slug).length} pieces</p><h3 className="display-type mt-2 text-3xl sm:text-4xl">{category.name}</h3></div>
                <span className="grid size-10 place-items-center rounded-full border border-white/60"><ArrowRight className="size-5" /></span>
              </div>
            </div>
          </Link>)}
        </div>
      </section>
      <section className="border-y border-current/10 bg-white/55 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div><p className="text-xs font-semibold uppercase tracking-[.18em] opacity-60">The {store.brand} edit</p><h2 className="display-type mt-3 text-5xl sm:text-6xl">Objects worth a closer look.</h2></div>
            <Link href="/shop" className="flex items-center gap-2 border-b border-current pb-1 text-sm font-medium">See the whole shop <ArrowRight className="size-4" /></Link>
          </div>
          <ProductGrid items={products} limit={8} />
        </div>
      </section>
      <section className="bg-[var(--brand-ink)] text-[var(--brand-paper)]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="relative min-h-[380px] overflow-hidden lg:min-h-[560px]"><Image src={categories[4].image} alt={categories[4].name + " collection"} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
          <div className="flex flex-col justify-center px-7 py-16 sm:px-12 lg:px-20">
            <p className="text-xs font-semibold uppercase tracking-[.2em] opacity-65">The collection / 0{5}</p>
            <h2 className="display-type mt-6 max-w-lg text-5xl leading-[1.03] sm:text-7xl">A closer look at {categories[4].name.toLowerCase()}.</h2>
            <p className="mt-7 max-w-md text-base leading-8 opacity-75">{categories[4].description} Discover a focused selection, chosen to make the everyday more considered.</p>
            <Link href={'/category/' + categories[4].slug} className="mt-9 inline-flex min-h-11 w-fit items-center gap-3 border-b border-current pb-1 text-sm font-semibold">Explore {categories[4].name} <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10 lg:py-28">
        <div className="relative aspect-[5/4] bg-[var(--brand-soft)]">
          <Image src={categories[2].image} alt={store.brand + " collection artwork"} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.18em] opacity-60">The story behind {store.brand}</p>
          <h2 className="display-type mt-3 text-5xl leading-tight sm:text-6xl">A point of view, thoughtfully made.</h2>
          <p className="mt-7 max-w-lg text-base leading-8 opacity-70">{store.about}</p>
          <p className="mt-4 max-w-lg text-sm leading-7 opacity-60">This is a sample storefront. The products and stories are presented to show how a niche shop can feel and work online.</p>
          <Button render={<Link href="/about" />} variant="outline" className="mt-8 rounded-none border-current/30 bg-transparent px-7">Our story <ArrowRight className="ml-2 size-4" /></Button>
        </div>
      </section>
      <section className="border-y border-current/10 bg-[var(--brand-soft)]/45 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-10 lg:px-10">
          {services.map((service) => <div key={service.title} className="border-t border-current/15 pt-5"><service.icon className="size-6" strokeWidth={1.5} /><h3 className="mt-5 font-semibold">{service.title}</h3><p className="mt-2 text-sm leading-6 opacity-65">{service.text}</p></div>)}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-24 lg:px-10 lg:py-28">
        <div><p className="text-sm font-medium opacity-60">Good to know</p><h2 className="display-type mt-3 text-4xl sm:text-6xl">A few quick answers.</h2><p className="mt-5 max-w-sm text-sm leading-7 opacity-65">Everything in this storefront is sample content. Here is how the demo works.</p></div>
        <div className="divide-y divide-current/15 border-t border-b border-current/15">
          {store.faq.map((item,index) => <div key={item.q} className="collapse collapse-arrow rounded-none">
            <input type="radio" name="store-faq" defaultChecked={index===0} aria-label={item.q} />
            <div className="collapse-title pr-12 text-base font-medium">{item.q}</div>
            <div className="collapse-content text-sm leading-7 opacity-65">{item.a}</div>
          </div>)}
        </div>
      </section>
      <Newsletter />
    </main>
  );
}
