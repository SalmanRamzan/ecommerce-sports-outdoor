"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { store } from "@/lib/store";

const slides = [
  { image: store.hero, kicker: store.niche, title: store.slogan, body: store.line, href: "/shop", cta: "Explore the collection" },
  { image: store.categories[0].image, kicker: "The collection", title: store.categories[0].name, body: store.categories[0].description, href: "/category/" + store.categories[0].slug, cta: "Shop the edit" },
  { image: store.categories[1].image, kicker: "Made for your day", title: store.categories[1].name, body: store.categories[1].description, href: "/category/" + store.categories[1].slug, cta: "Discover more" },
];
export function HeroCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((index) => (index+1)%slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  const slide = slides[active];
  return (
    <section className="relative min-h-[640px] overflow-hidden bg-[var(--brand-ink)] text-white sm:min-h-[700px]" aria-label="Featured collections" aria-roledescription="carousel">
      {active === 0 ? <><Image src={slide.image} alt={slide.kicker + " collection"} fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" /></> : <><div className="absolute inset-y-0 right-0 w-full sm:w-[56%]"><Image src={slide.image} alt={slide.kicker + " collection"} fill sizes="(max-width: 640px) 100vw, 56vw" className="object-cover" /></div><div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-ink)] via-[var(--brand-ink)]/95 to-[var(--brand-ink)]/20" /></>}
      <div className="relative mx-auto flex min-h-[640px] max-w-7xl items-center px-5 py-28 sm:min-h-[700px] sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[.22em] text-white/80"><span className="h-px w-7 bg-white/70" /> {slide.kicker}</p>
          <h1 className="display-type mt-7 text-6xl leading-[.98] sm:text-8xl lg:text-[7rem]">{slide.title}</h1>
          <p className="mt-8 max-w-md text-base leading-7 text-white/85 sm:text-lg">{slide.body}</p>
          <Button render={<Link href={slide.href} />} size="lg" className="mt-10 h-13 rounded-none bg-white px-8 text-[var(--brand-ink)] hover:bg-white/85">
            {slide.cta}<ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-[10px] font-semibold uppercase tracking-[.25em] text-white/70 md:block">A collection for curious living</div>
      <div className="absolute bottom-7 left-5 flex items-center gap-3 sm:left-8 lg:left-[max(2.5rem,calc((100vw-80rem)/2))]">
        {slides.map((item,index) => <button key={item.title} onClick={() => setActive(index)} aria-label={"Go to slide " + (index+1)} aria-current={index===active} className={"h-1 rounded-full transition-all " + (index===active ? "w-12 bg-white" : "w-6 bg-white/45")} />)}
      </div>
      <div className="absolute bottom-5 right-5 flex gap-2 sm:right-8">
        <button onClick={() => setActive((active+slides.length-1)%slides.length)} aria-label="Previous slide" className="grid size-10 place-items-center rounded-full border border-white/40 hover:bg-white/15"><ArrowLeft className="size-4" /></button>
        <button onClick={() => setActive((active+1)%slides.length)} aria-label="Next slide" className="grid size-10 place-items-center rounded-full border border-white/40 hover:bg-white/15"><ArrowRight className="size-4" /></button>
      </div>
    </section>
  );
}
