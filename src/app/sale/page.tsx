import type { Metadata } from "next";
import { CollectionPage } from "@/components/collection-page";
import { products } from "@/lib/store";
export const metadata: Metadata = { title: "The sale edit" };
export default function Page() { return <CollectionPage title="The sale edit" intro="Sample offers, selected from across the collection. Prices are for demonstration only." items={products.filter((item) => item.oldPrice && item.oldPrice > item.price)} />; }
