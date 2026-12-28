"use client";

import { useSyncExternalStore } from "react";

// Reading list, kept in this browser only. Nothing is sent anywhere.
const KEY = "dbgi-saved";
const EVENT = "dbgi-saved-change";
const EMPTY: string[] = [];

let raw: string | null = null;
let list: string[] = EMPTY;

function read(): string[] {
  let next: string | null = null;
  try {
    next = window.localStorage.getItem(KEY);
  } catch {
    return list;
  }
  if (next !== raw) {
    raw = next;
    try {
      const parsed: unknown = next ? JSON.parse(next) : [];
      list = Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === "string") : EMPTY;
    } catch {
      list = EMPTY;
    }
  }
  return list;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function toggleSaved(slug: string) {
  const current = read();
  const next = current.includes(slug) ? current.filter((s) => s !== slug) : [slug, ...current];
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked: the list cannot be kept in this browser.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Drops saved stories that are no longer published, so the count stays true. */
export function pruneSaved(published: string[]) {
  read().filter((slug) => !published.includes(slug)).forEach(toggleSaved);
}

export function useSaved(): string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
