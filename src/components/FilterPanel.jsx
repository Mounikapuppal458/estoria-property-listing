import { X } from "lucide-react";
import { cities, propertyTypes } from "../data/properties";
import { PRICE_BUCKETS, BEDROOM_BUCKETS } from "../utils/format";

export default function FilterPanel({ filters, setFilters, resultCount }) {
  function toggleArrayFilter(key, value) {
    setFilters((prev) => {
      const arr = prev[key];
      const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
      return { ...prev, [key]: next };
    });
  }

  function clearAll() {
    setFilters({ types: [], priceBuckets: [], bedrooms: [], city: "All", q: "" });
  }

  const activeCount =
    filters.types.length + filters.priceBuckets.length + filters.bedrooms.length + (filters.city !== "All" ? 1 : 0);

  return (
    <aside className="thin-scroll max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-line bg-white p-5 dark:border-white/10 dark:bg-ink-soft lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-medium text-ink dark:text-porcelain">Filters</h3>
        {activeCount > 0 && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-wide text-brass hover:underline"
          >
            <X size={12} /> Clear ({activeCount})
          </button>
        )}
      </div>

      <p className="mt-1 text-xs text-ink-soft/50 dark:text-porcelain/40">{resultCount} matching results</p>

      <FilterGroup title="Property Type">
        {propertyTypes.map((t) => (
          <Checkbox
            key={t}
            label={t}
            checked={filters.types.includes(t)}
            onChange={() => toggleArrayFilter("types", t)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price Range">
        {PRICE_BUCKETS.map((b) => (
          <Checkbox
            key={b.label}
            label={b.label}
            checked={filters.priceBuckets.includes(b.label)}
            onChange={() => toggleArrayFilter("priceBuckets", b.label)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Bedrooms">
        <div className="flex flex-wrap gap-2">
          {BEDROOM_BUCKETS.map((b) => (
            <button
              key={b}
              onClick={() => toggleArrayFilter("bedrooms", b)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.bedrooms.includes(b)
                  ? "border-brass bg-brass text-ink"
                  : "border-line text-ink-soft/70 hover:border-brass dark:border-white/15 dark:text-porcelain/70"
              }`}
            >
              {b} BHK
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="City">
        <select
          value={filters.city}
          onChange={(e) => setFilters((prev) => ({ ...prev, city: e.target.value }))}
          className="w-full rounded-lg border border-line bg-transparent px-3 py-2 text-sm text-ink-soft focus:border-brass focus:outline-none dark:border-white/15 dark:text-porcelain"
        >
          <option value="All">All Cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </FilterGroup>
    </aside>
  );
}

function FilterGroup({ title, children }) {
  return (
    <div className="mt-6 border-t border-line pt-5 first:mt-4 first:border-0 first:pt-0 dark:border-white/10">
      <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-soft/50 dark:text-porcelain/40">
        {title}
      </h4>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Checkbox({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft/80 dark:text-porcelain/70">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-line accent-[#b8863b]"
      />
      {label}
    </label>
  );
}
