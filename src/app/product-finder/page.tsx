import type { Metadata } from "next";
import { ProductFinder } from "@/components/product-finder";
import { store } from "@/lib/store";

export const metadata: Metadata = {
  title: "Product finder",
  description: `Find a sample product in the ${store.brand} collection by category and budget.`,
};

export default function Page() {
  return <ProductFinder />;
}
