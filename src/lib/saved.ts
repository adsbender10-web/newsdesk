"use client";

import { useSyncExternalStore } from "react";

export interface SavedStory {
  slug: string;
  href: string;
  headline: string;
  publishedAt: string;
}

const KEY = "saved-stories";
const EMPTY: SavedStory[] = [];
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cached: SavedStory[] = EMPTY;

function read(): SavedStory[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const value: unknown = raw ? JSON.parse(raw) : [];
      cached = Array.isArray(value) ? (value as SavedStory[]) : EMPTY;
    } catch {
      cached = EMPTY;
    }
  }
  return cached;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useSaved(): SavedStory[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function toggleSaved(story: SavedStory): boolean {
  const current = read();
  const next = current.some((s) => s.slug === story.slug)
    ? current.filter((s) => s.slug !== story.slug)
    : [story, ...current];
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  listeners.forEach((l) => l());
  return true;
}
