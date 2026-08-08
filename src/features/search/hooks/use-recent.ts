"use client";

import { useCallback, useEffect, useState } from "react";
import type { RecentItem } from "../types";

const STORAGE_KEY = "humanore:recent-search";
const MAX_RECENT = 6;

/**
 * Recently-opened palette items, persisted per-browser in localStorage
 * (wiki 15 §Son Aramalar — user-scoped once auth/profile lands). Newest first,
 * de-duplicated by id, capped at MAX_RECENT.
 */
export function useRecent() {
  const [recent, setRecent] = useState<RecentItem[]>([]);

  // Read persisted recents after mount. localStorage isn't available during SSR,
  // so this must be a post-mount setState (a lazy initializer would hydrate empty
  // and never re-read); the one-time sync from an external store is intentional.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydrate from localStorage
      if (raw) setRecent(JSON.parse(raw) as RecentItem[]);
    } catch {
      // Corrupt/unavailable storage → start empty; never throw.
    }
  }, []);

  const pushRecent = useCallback((item: RecentItem) => {
    setRecent((prev) => {
      const next = [item, ...prev.filter((r) => r.id !== item.id)].slice(
        0,
        MAX_RECENT,
      );
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota/availability errors — recents are best-effort.
      }
      return next;
    });
  }, []);

  return { recent, pushRecent };
}
