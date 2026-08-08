/** Record kinds the command palette can surface (wiki 15 §Kayıt Türüne Göre Gruplama). */
export type SearchItemType = "job" | "page" | "action";

/** A ready-to-render palette result with its display + navigation data. */
export interface SearchResult {
  id: string;
  type: SearchItemType;
  /** Resolved display title (job title from data; page/action from i18n). */
  title: string;
  /** Secondary line — e.g. a job's department · location. */
  subtitle?: string;
  href: string;
  /** Extra searchable terms (department, ref no, …); normalized at filter time. */
  keywords?: string[];
}

/**
 * A recently-opened item persisted to localStorage (wiki 15 §Son Aramalar).
 * Stores resolved fields so it renders without re-fetching; the icon is
 * re-derived from `type` at render time (components aren't serializable).
 */
export interface RecentItem {
  id: string;
  type: SearchItemType;
  title: string;
  subtitle?: string;
  href: string;
}
