import type { Metadata } from "next";
import { CollectionPage } from "@/components/collection-page";
import { products } from "@/lib/store";
export const metadata: Metadata = { title: "Gift ideas" };
export default function Page() { return <CollectionPage title="Gift ideas" intro="Thoughtful sample picks across different categories and price points." items={[...products].sort((a,b) => a.price - b.price).slice(0, 8)} />; }
