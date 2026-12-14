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
    <section className="relative min-h-[600px] overflow-hidden bg-[var(--brand-ink)] text-white sm:min-h-[680px]" aria-label="Featured collections" aria-roledescription="carousel">
      <Image src={slide.image} alt={slide.kicker + " collection"} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/5" />
      <div className="relative mx-auto flex min-h-[600px] max-w-7xl items-center px-5 py-24 sm:min-h-[680px] sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-white/80">{slide.kicker}</p>
          <h1 className="display-type mt-6 text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">{slide.title}</h1>
          <p className="mt-7 max-w-md text-base leading-7 text-white/85 sm:text-lg">{slide.body}</p>
          <Button render={<Link href={slide.href} />} size="lg" className="mt-9 rounded-none bg-white px-7 text-[var(--brand-ink)] hover:bg-white/85">
            {slide.cta}<ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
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
