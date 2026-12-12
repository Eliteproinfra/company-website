/**
 * Search for the admin list pages.
 *
 * Every word typed must appear somewhere in the row's fields, in any order and
 * case-insensitively — so "godrej gurgaon" finds Godrej Vrikshya by its title
 * and its location together. Empty or whitespace-only input matches everything.
 */

/** Normalises `?q=` from searchParams: trimmed, capped, never undefined. */
export function readSearchQuery(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return (raw ?? "").trim().slice(0, 100);
}

/**
 * Reads a filter param, keeping it only if it is one of the allowed values —
 * so a stale or hand-typed `?status=xyz` shows everything instead of nothing.
 */
export function readFilter(
  value: string | string[] | undefined,
  allowed: ReadonlyArray<{ value: string }>
): string {
  const raw = (Array.isArray(value) ? value[0] : value) ?? "";
  return allowed.some((option) => option.value === raw) ? raw : "";
}

/** Drop-down options from a column's distinct, non-empty values, A–Z. */
export function distinctOptions(
  values: ReadonlyArray<string | null | undefined>
): { value: string; label: string }[] {
  const unique = new Set<string>();
  for (const value of values) {
    const trimmed = (value ?? "").trim();
    if (trimmed) unique.add(trimmed);
  }
  return [...unique]
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))
    .map((value) => ({ value, label: value }));
}

export const PUBLISH_STATUS_OPTIONS = [
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
] as const;

/** Applies a "published" / "draft" status filter; "" passes everything. */
export function matchesStatus(status: string, isPublished: unknown): boolean {
  if (!status) return true;
  return status === "published" ? Boolean(isPublished) : !isPublished;
}

export function searchTerms(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

export function matchesSearch(
  query: string,
  fields: ReadonlyArray<string | number | null | undefined>
): boolean {
  const terms = searchTerms(query);
  if (terms.length === 0) return true;
  const haystack = fields
    .filter((field) => field !== null && field !== undefined && field !== "")
    .join(" ")
    .toLowerCase();
  return terms.every((term) => haystack.includes(term));
}
