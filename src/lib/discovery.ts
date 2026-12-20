"use client";

import { useSyncExternalStore } from "react";
import { store } from "@/lib/store";

const compareKey = `${store.slug}-compare`;
const recentKey = `${store.slug}-recent`;
const empty: string[] = [];
const changed = "storefront-discovery-change";
let compareRaw = "";
let compareCache = empty;
let recentRaw = "";
let recentCache = empty;

function read(key: string, kind: "compare" | "recent") {
  if (typeof window === "undefined") return empty;
  const raw = window.localStorage.getItem(key) || "[]";
  if (kind === "compare" && raw === compareRaw) return compareCache;
  if (kind === "recent" && raw === recentRaw) return recentCache;
  let items: string[] = empty;
  try { const parsed: unknown = JSON.parse(raw); if (Array.isArray(parsed)) items = parsed.filter((item): item is string => typeof item === "string"); } catch { /* Ignore malformed browser data. */ }
  if (kind === "compare") { compareRaw = raw; compareCache = items; } else { recentRaw = raw; recentCache = items; }
  return items;
}
const listen = (callback: () => void) => { window.addEventListener(changed, callback); window.addEventListener("storage", callback); return () => { window.removeEventListener(changed, callback); window.removeEventListener("storage", callback); }; };
function write(key: string, values: string[]) { window.localStorage.setItem(key, JSON.stringify(values)); window.dispatchEvent(new Event(changed)); }
export function useCompare() { return useSyncExternalStore(listen, () => read(compareKey, "compare"), () => empty); }
export function useRecent() { return useSyncExternalStore(listen, () => read(recentKey, "recent"), () => empty); }
export function toggleCompare(slug: string) { const current = read(compareKey, "compare"); write(compareKey, current.includes(slug) ? current.filter((item) => item !== slug) : [slug, ...current].slice(0, 3)); }
export function recordRecent(slug: string) { const current = read(recentKey, "recent"); if (current[0] !== slug) write(recentKey, [slug, ...current.filter((item) => item !== slug)].slice(0, 12)); }
export function clearRecent() { write(recentKey, []); }
