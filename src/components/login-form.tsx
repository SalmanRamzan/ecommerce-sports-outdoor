"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { store } from "@/lib/store";

export function LoginForm({mode}:{mode:"login"|"signup"|"forgot-password"}) {
  const [complete,setComplete] = useState(false);
  const title = mode==="signup"?"Create an account":mode==="forgot-password"?"Reset your password":"Welcome back";
  if (complete) return <Card className="rounded-none border-current/15 bg-white/70 p-8 text-center"><CheckCircle2 className="mx-auto size-10 text-[var(--brand-accent)]" /><CardTitle className="mt-4">Demo complete</CardTitle><p className="mt-3 text-sm leading-6 opacity-65">No account was created and no details were sent or stored.</p><Button render={<Link href="/shop" />} variant="outline" className="mt-6 rounded-none">Browse the shop</Button></Card>;
  return (
    <Card className="rounded-none border-current/15 bg-white/75 shadow-none">
      <CardHeader><CardTitle className="display-type text-3xl">{title}</CardTitle><CardDescription>Explore the {store.brand} account experience. Authentication is not connected in this demo.</CardDescription></CardHeader>
      <CardContent><form onSubmit={(event) => {event.preventDefault();setComplete(true);}}><FieldGroup>
        {mode==="signup" && <Field><FieldLabel htmlFor="name">Full name</FieldLabel><Input id="name" required autoComplete="name" /></Field>}
        <Field><FieldLabel htmlFor="email">Email</FieldLabel><Input id="email" type="email" required autoComplete="email" /></Field>
        {mode!=="forgot-password" && <Field><FieldLabel htmlFor="password">Password</FieldLabel><Input id="password" type="password" required minLength={8} autoComplete={mode==="login"?"current-password":"new-password"} /></Field>}
        <Field><Button type="submit" className="h-11 w-full rounded-none bg-[var(--brand-ink)] text-white">{mode==="signup"?"Preview sign up":mode==="forgot-password"?"Preview reset":"Preview sign in"}</Button></Field>
      </FieldGroup></form>
      <div className="mt-6 flex flex-wrap justify-between gap-3 text-xs">
        {mode!=="login" && <Link href="/auth/login" className="underline underline-offset-4">Sign in</Link>}
        {mode!=="signup" && <Link href="/auth/signup" className="underline underline-offset-4">Create account</Link>}
        {mode==="login" && <Link href="/auth/forgot-password" className="underline underline-offset-4">Forgot password?</Link>}
      </div>
      <p className="mt-7 text-xs leading-5 opacity-50">By exploring this demo, you can review the sample <Link href="/legal/terms" className="underline">terms</Link> and <Link href="/legal/privacy" className="underline">privacy notice</Link>.</p>
      </CardContent>
    </Card>
  );
}
