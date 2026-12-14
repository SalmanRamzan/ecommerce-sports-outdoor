"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { store } from "@/lib/store";

export default function ContactPage() {
  const [sent,setSent] = useState(false);
  return (
    <main className="mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-10 lg:py-24">
      <div><p className="text-sm opacity-60">Get in touch</p><h1 className="display-type mt-3 text-5xl leading-[1.05] sm:text-7xl">We&apos;re all ears.</h1><p className="mt-7 max-w-md text-base leading-8 opacity-70">Questions about {store.brand}? Explore this contact layout and see how a customer message would work in a full storefront.</p><div className="mt-12 border-t border-current/20 pt-7"><Mail className="size-6" strokeWidth={1.5} /><h2 className="mt-4 text-lg font-semibold">A demo contact experience</h2><p className="mt-2 max-w-sm text-sm leading-7 opacity-65">This form does not send a message or store your information. A production shop would connect it to a support inbox.</p></div><Link href="/legal/privacy" className="mt-10 inline-flex items-center gap-2 text-sm underline underline-offset-4">How this demo handles data <ArrowUpRight className="size-4" /></Link></div>
      <div className="h-fit bg-white/65 p-7 sm:p-10">
        {sent ? <div className="py-20 text-center"><CheckCircle2 className="mx-auto size-11 text-[var(--brand-accent)]" /><h2 className="display-type mt-5 text-3xl">Message preview complete.</h2><p className="mt-3 text-sm opacity-65">Nothing was sent or saved. Thanks for exploring the demo.</p><Button onClick={() => setSent(false)} variant="outline" className="mt-7 rounded-none">Write another</Button></div> :
          <form onSubmit={(event) => {event.preventDefault();setSent(true);}} className="space-y-6"><h2 className="text-xl font-semibold">Send a message</h2><div className="grid gap-5 sm:grid-cols-2"><label className="text-sm">First name<Input required autoComplete="given-name" className="mt-2 h-12 rounded-none" /></label><label className="text-sm">Last name<Input required autoComplete="family-name" className="mt-2 h-12 rounded-none" /></label></div><label className="block text-sm">Email<Input type="email" required autoComplete="email" className="mt-2 h-12 rounded-none" /></label><label className="block text-sm">Subject<Input required className="mt-2 h-12 rounded-none" /></label><label className="block text-sm">Message<textarea required rows={6} className="mt-2 w-full border border-input bg-transparent p-3 text-sm outline-none focus:border-current" placeholder="Tell us what is on your mind..." /></label><Button type="submit" className="h-12 w-full rounded-none bg-[var(--brand-ink)] text-white">Preview message</Button><p className="text-xs opacity-55">Your message stays in this browser session and is not submitted.</p></form>}
      </div>
    </main>
  );
}
