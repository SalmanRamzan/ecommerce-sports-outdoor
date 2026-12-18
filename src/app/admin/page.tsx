import type { Metadata } from "next";
import { AdminConsole } from "@/components/admin-console";
import { store } from "@/lib/store";

export const metadata: Metadata = {
  title: `${store.brand} Studio`,
  description: `A browser-local admin demo for the ${store.brand} concept storefront.`,
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminConsole />;
}
