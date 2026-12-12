"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export type AdminFilter = {
  /** URL param name, e.g. "status". */
  name: string;
  /** Shown as the first, "everything" option: "All categories". */
  label: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  /** Current value from searchParams; "" means no filter. */
  value: string;
};

/**
 * Search box plus filter drop-downs for the admin list pages.
 *
 * The query lives in `?q=` and each filter in its own param, so the page
 * itself (a Server Component) does the filtering, a reload keeps the results,
 * and the URL can be shared. Typing updates the URL after a short pause; a
 * filter applies as soon as it is picked. It is also a plain GET form, so Enter
 * works even before the page's JavaScript has loaded.
 *
 * `keep` carries the other params the page needs (`kind`, `department`) — the
 * flash params (`saved`, `deleted`) are dropped on purpose, so an old "Saved"
 * notice does not hang around while searching.
 */
export default function AdminSearch({
  defaultValue = "",
  placeholder = "Search…",
  keep = {},
  filters = [],
}: {
  defaultValue?: string;
  placeholder?: string;
  keep?: Record<string, string>;
  filters?: ReadonlyArray<AdminFilter>;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [value, setValue] = useState(defaultValue);
  const [filterValues, setFilterValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(filters.map((filter) => [filter.name, filter.value]))
  );
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function hrefFor(query: string, selected: Record<string, string>): string {
    const params = new URLSearchParams(keep);
    for (const [name, selectedValue] of Object.entries(selected)) {
      if (selectedValue) params.set(name, selectedValue);
    }
    const trimmed = query.trim();
    if (trimmed) params.set("q", trimmed);
    const search = params.toString();
    return search ? `${pathname}?${search}` : pathname;
  }

  function navigate(query: string, selected: Record<string, string> = filterValues) {
    if (timer.current) clearTimeout(timer.current);
    router.replace(hrefFor(query, selected), { scroll: false });
  }

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function onChange(next: string) {
    setValue(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => navigate(next), 300);
  }

  function onFilterChange(name: string, next: string) {
    const selected = { ...filterValues, [name]: next };
    setFilterValues(selected);
    navigate(value, selected);
  }

  const anyActive = Boolean(value.trim()) || Object.values(filterValues).some(Boolean);

  function clearAll() {
    const cleared = Object.fromEntries(filters.map((filter) => [filter.name, ""]));
    setValue("");
    setFilterValues(cleared);
    navigate("", cleared);
  }

  return (
    <form
      role="search"
      method="get"
      action={pathname}
      onSubmit={(event) => {
        event.preventDefault();
        navigate(value);
      }}
      className="flex flex-wrap items-center gap-3"
    >
      {Object.entries(keep).map(([name, keptValue]) => (
        <input key={name} type="hidden" name={name} value={keptValue} />
      ))}

      <div className="relative w-full max-w-md">
        <i
          className="fas fa-search pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-neutral-400"
          aria-hidden="true"
        />
        <input
          type="search"
          name="q"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && value) {
              event.preventDefault();
              setValue("");
              navigate("");
            }
          }}
          placeholder={placeholder}
          aria-label={placeholder}
          autoComplete="off"
          className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-10 pr-10 text-sm text-dark-black outline-none transition-colors placeholder:text-neutral-400 focus:border-primary-gold focus:ring-2 focus:ring-primary-gold/20 [&::-webkit-search-cancel-button]:hidden"
        />
        {value ? (
          <button
            type="button"
            onClick={() => {
              setValue("");
              navigate("");
            }}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-dark-black"
          >
            <i className="fas fa-times text-sm" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {filters.map((filter) => {
        const selected = filterValues[filter.name] ?? "";
        return (
          <select
            key={filter.name}
            name={filter.name}
            value={selected}
            onChange={(event) => onFilterChange(filter.name, event.target.value)}
            aria-label={filter.label}
            className={`rounded-xl border bg-white py-2.5 pl-3 pr-8 text-sm outline-none transition-colors focus:border-primary-gold focus:ring-2 focus:ring-primary-gold/20 ${
              selected
                ? "border-primary-gold font-semibold text-dark-black"
                : "border-neutral-200 text-neutral-600"
            }`}
          >
            <option value="">{filter.label}</option>
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      })}

      {/* Without JavaScript the selects need a button to submit them. */}
      <noscript>
        <button
          type="submit"
          className="rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold"
        >
          Apply
        </button>
      </noscript>

      {anyActive && filters.length > 0 ? (
        <button
          type="button"
          onClick={clearAll}
          className="text-sm font-semibold text-primary-gold hover:underline"
        >
          Clear all
        </button>
      ) : null}
    </form>
  );
}
