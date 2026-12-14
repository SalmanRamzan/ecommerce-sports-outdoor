import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { store } from "@/lib/store";

const pages = {
  privacy: { title:"Privacy", lead:"This concept storefront does not run a customer database or send form submissions.", sections:[
    ["Local browser data","The cart and wishlist are stored in your browser's local storage. They are only used to demonstrate shopping interactions on this site."],
    ["Forms","Contact, newsletter, checkout, and account forms are previews. Their contents are not submitted to a server by this demo."],
    ["Images","Sample imagery is used to illustrate the storefront design."]]},
  terms: { title:"Terms of use", lead:"This site is a design and functionality demo, not an operating retailer.", sections:[
    ["Sample content","Product descriptions, images, availability, and prices are placeholders and should not be treated as offers for sale."],
    ["No transactions","The cart and checkout do not create orders, take payment, or arrange fulfilment."],
    ["Using the demo","You may browse and test the visible interface. Real commerce would require a backend, payment provider, and policies."]]},
  shipping: { title:"Shipping", lead:"No physical or digital goods are shipped from this concept storefront.", sections:[
    ["How a live store would work","A production store would show delivery methods, regions, costs, and time estimates at checkout."],
    ["Demo checkout","The shipping fields demonstrate layout and validation only. Entered information is discarded."]]},
  returns: { title:"Returns & refunds", lead:"There are no real purchases or refunds in this frontend demo.", sections:[
    ["Production policy","A real store would publish its return window, item conditions, refund method, and support contact here."],
    ["Demo products","All products shown are sample listings. The checkout cannot place an order."]]},
};
type Key = keyof typeof pages;
export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> { const {slug}=await params; return {title:pages[slug as Key]?.title || "Legal"}; }
export default async function LegalPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const page=pages[slug as Key];
  if (!page) notFound();
  return <main className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24"><Link href="/" className="text-xs opacity-55">Home</Link><p className="mt-14 text-sm opacity-55">{store.brand} · Demo policy</p><h1 className="display-type mt-3 text-5xl sm:text-7xl">{page.title}</h1><p className="mt-7 max-w-2xl text-lg leading-8 opacity-70">{page.lead}</p><div className="mt-14 divide-y divide-current/15 border-t border-current/15">{page.sections.map(([title,body]) => <section key={title} className="grid gap-4 py-7 sm:grid-cols-[180px_1fr]"><h2 className="font-semibold">{title}</h2><p className="text-sm leading-7 opacity-65">{body}</p></section>)}</div><p className="mt-10 text-xs opacity-50">Sample policy for an ecommerce storefront prototype. Not legal advice or a live merchant policy.</p></main>;
}
