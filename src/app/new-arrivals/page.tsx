import type { Metadata } from "next";
import { CollectionPage } from "@/components/collection-page";
import { products } from "@/lib/store";
export const metadata: Metadata = { title: "New arrivals" };
export default function Page() { return <CollectionPage title="New arrivals" intro="A fresh look at the latest pieces in this sample collection." items={[...products].reverse().slice(0, 8)} />; }
