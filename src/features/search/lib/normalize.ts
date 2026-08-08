/**
 * Turkish-aware search normalization (wiki 15 §Türkçe Karakter Normalleştirmesi).
 * Folds ç/ğ/ı/ö/ş/ü to their ASCII base and lowercases, so "Ayse" matches
 * "Ayşe" and "Cagri" matches "Çağrı" in both directions (both sides normalize
 * to the same form). Client-side; a real backend search would do this in the
 * index (pg_unaccent / analyzer) — this covers the MVP command-palette filter.
 */
export function normalize(input: string): string {
  return input
    .replace(/[İIı]/g, "i")
    .replace(/[Çç]/g, "c")
    .replace(/[Ğğ]/g, "g")
    .replace(/[Öö]/g, "o")
    .replace(/[Şş]/g, "s")
    .replace(/[Üü]/g, "u")
    .toLowerCase()
    .trim();
}

/**
 * Does `haystack` contain the normalized `query`? Used by the command palette's
 * cmdk filter so partial + Turkish-insensitive matches work (wiki 15 §Kısmi Eşleşme).
 */
export function matches(haystack: string, query: string): boolean {
  const q = normalize(query);
  if (!q) return true;
  return normalize(haystack).includes(q);
}
