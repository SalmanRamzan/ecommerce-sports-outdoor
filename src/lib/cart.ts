"use client";

import { useSyncExternalStore } from "react";
import { products, type Product } from "@/lib/store";

export type CartLine = { slug: string; quantity: number };
const CART_KEY = "bundle-demo-cart";
const WISH_KEY = "bundle-demo-wishlist";
const EMPTY_CART: CartLine[] = [];
const EMPTY_WISH: string[] = [];
let cartRaw = "";
let cartCached: CartLine[] = EMPTY_CART;
let wishRaw = "";
let wishCached: string[] = EMPTY_WISH;

const cartEvent = "bundle-cart-change";
const wishEvent = "bundle-wish-change";
const listen = (name: string) => (callback: () => void) => {
  window.addEventListener(name, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(name, callback);
    window.removeEventListener("storage", callback);
  };
};
function readCart() {
  const raw = window.localStorage.getItem(CART_KEY) || "[]";
  if (raw !== cartRaw) {
    cartRaw = raw;
    try {
      const parsed: unknown = JSON.parse(raw);
      cartCached = Array.isArray(parsed)
        ? parsed.filter(
            (line): line is CartLine =>
              typeof line === "object" &&
              line !== null &&
              typeof line.slug === "string" &&
              typeof line.quantity === "number" &&
              line.quantity > 0,
          )
        : EMPTY_CART;
    } catch {
      cartCached = EMPTY_CART;
    }
  }
  return cartCached;
}
function readWish() {
  const raw = window.localStorage.getItem(WISH_KEY) || "[]";
  if (raw !== wishRaw) {
    wishRaw = raw;
    try {
      const parsed: unknown = JSON.parse(raw);
      wishCached = Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === "string")
        : EMPTY_WISH;
    } catch {
      wishCached = EMPTY_WISH;
    }
  }
  return wishCached;
}
function writeCart(lines: CartLine[]) {
  window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(cartEvent));
}
function writeWish(slugs: string[]) {
  window.localStorage.setItem(WISH_KEY, JSON.stringify(slugs));
  window.dispatchEvent(new Event(wishEvent));
}
export function useCart() {
  return useSyncExternalStore(listen(cartEvent), readCart, () => EMPTY_CART);
}
export function useWishlist() {
  return useSyncExternalStore(listen(wishEvent), readWish, () => EMPTY_WISH);
}
export function addToCart(slug: string, amount = 1) {
  if (!products.some((product) => product.slug === slug)) return;
  const lines = readCart();
  const found = lines.find((line) => line.slug === slug);
  writeCart(
    found
      ? lines.map((line) =>
          line.slug === slug
            ? { ...line, quantity: Math.min(99, line.quantity + amount) }
            : line,
        )
      : [...lines, { slug, quantity: amount }],
  );
}
export function setQuantity(slug: string, quantity: number) {
  writeCart(
    readCart()
      .map((line) => (line.slug === slug ? { ...line, quantity } : line))
      .filter((line) => line.quantity > 0),
  );
}
export function clearCart() {
  writeCart([]);
}
export function toggleWishlist(slug: string) {
  const slugs = readWish();
  writeWish(slugs.includes(slug) ? slugs.filter((x) => x !== slug) : [...slugs, slug]);
}
export function detailedCart(lines: CartLine[]): { product: Product; quantity: number }[] {
  return lines.flatMap((line) => {
    const product = products.find((item) => item.slug === line.slug);
    return product ? [{ product, quantity: line.quantity }] : [];
  });
}
