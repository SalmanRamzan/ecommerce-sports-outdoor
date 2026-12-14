import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";
import { store } from "@/lib/store";

const modes = ["login","signup","forgot-password"] as const;
type Mode = typeof modes[number];
export function generateStaticParams() { return modes.map((mode) => ({mode})); }
export async function generateMetadata({params}:{params:Promise<{mode:string}>}):Promise<Metadata> { const {mode}=await params; return {title:mode==="signup"?"Create account":mode==="forgot-password"?"Reset password":"Sign in"}; }
export default async function AuthPage({params}:{params:Promise<{mode:string}>}) {
  const {mode}=await params;
  if (!modes.includes(mode as Mode)) notFound();
  return <main className="mx-auto grid min-h-[70vh] max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10"><div><Link href="/" className="brand-mark text-2xl">{store.brand}</Link><h1 className="display-type mt-12 max-w-lg text-5xl leading-tight sm:text-7xl">Your next find starts here.</h1><p className="mt-6 max-w-md text-base leading-8 opacity-65">Browse, save favourites, and explore a thoughtful shopping experience. This account form is a frontend-only preview.</p></div><div className="w-full max-w-md justify-self-center"><LoginForm mode={mode as Mode} /></div></main>;
}
