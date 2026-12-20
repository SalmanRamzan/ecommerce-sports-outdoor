import type { Metadata } from "next";
import { CollectionPage } from "@/components/collection-page";
import { products } from "@/lib/store";
export const metadata: Metadata = { title: "Featured favourites" };
export default function Page() { return <CollectionPage title="Featured favourites" intro="A curated selection of standouts from this concept catalog. These are editorial picks, not sales rankings." items={[...products].sort((a,b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge))).slice(0, 8)} />; }
