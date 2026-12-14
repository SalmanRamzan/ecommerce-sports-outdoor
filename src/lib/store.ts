import raw from "@/data/site.json";

export type Category = {
  name: string;
  slug: string;
  image: string;
  description: string;
};
export type Product = {
  name: string;
  slug: string;
  category: string;
  price: number;
  oldPrice: number | null;
  badge: string | null;
  image: string;
  description: string;
  details: string[];
};
export type Store = {
  folder: string;
  slug: string;
  brand: string;
  niche: string;
  slogan: string;
  line: string;
  about: string;
  tone: string;
  colors: string[];
  hero: string;
  categories: Category[];
  products: Product[];
  faq: { q: string; a: string }[];
};
export const store = raw as Store;
export const categories = store.categories;
export const products = store.products;
export const categoryBySlug = (slug: string) =>
  categories.find((category) => category.slug === slug);
export const productBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);
export const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
