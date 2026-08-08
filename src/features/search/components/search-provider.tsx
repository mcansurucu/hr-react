"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Job } from "@/features/jobs";
import { CommandPalette } from "./command-palette";

interface SearchContextValue {
  /** Open the global command palette. */
  open: () => void;
}

const SearchContext = createContext<SearchContextValue | null>(null);

/** Access the global search palette (e.g. from the header trigger). */
export function useSearch(): SearchContextValue {
  const ctx = useContext(SearchContext);
  if (!ctx) {
    throw new Error("useSearch must be used within <SearchProvider>");
  }
  return ctx;
}

/**
 * Hosts the global command palette and its open state, and registers the
 * ⌘K / Ctrl+K shortcut (wiki 15 §Klavye ile Navigasyon). Mounted once in the
 * tenant layout so every page shares one palette. `jobs` is fetched on the
 * server and passed in (mock data until a search backend exists).
 */
export function SearchProvider({
  jobs,
  children,
}: {
  jobs: Job[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const openSearch = useCallback(() => setOpen(true), []);

  return (
    <SearchContext.Provider value={{ open: openSearch }}>
      {children}
      <CommandPalette jobs={jobs} open={open} onOpenChange={setOpen} />
    </SearchContext.Provider>
  );
}
