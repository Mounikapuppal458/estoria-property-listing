import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { properties } from "../data/properties";
import { PRICE_BUCKETS } from "../utils/format";
import PropertyCard from "../components/PropertyCard";
import SkeletonCard from "../components/SkeletonCard";
import FilterPanel from "../components/FilterPanel";
import { SortDropdown, Pagination } from "../components/Controls";

const PAGE_SIZE = 9;

export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    types: searchParams.get("type") ? [searchParams.get("type")] : [],
    priceBuckets: searchParams.get("price") ? [searchParams.get("price")] : [],
    bedrooms: searchParams.get("bhk") ? [searchParams.get("bhk")] : [],
    city: "All",
    q: searchParams.get("q") || "",
  });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setSearchParams(filters.q ? { q: filters.q } : {}, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.q]);

  const filtered = useMemo(() => {
    let list = [...properties];

    if (filters.q.trim()) {
      const q = filters.q.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      );
    }
    if (filters.types.length) {
      list = list.filter((p) => filters.types.includes(p.type));
    }
    if (filters.priceBuckets.length) {
      list = list.filter((p) =>
        filters.priceBuckets.some((label) => {
          const bucket = PRICE_BUCKETS.find((b) => b.label === label);
          return bucket && p.price >= bucket.min && p.price < bucket.max;
        })
      );
    }
    if (filters.bedrooms.length) {
      list = list.filter((p) => {
        const bhk = p.bedrooms >= 4 ? "4+" : String(p.bedrooms);
        return filters.bedrooms.includes(bhk);
      });
    }
    if (filters.city !== "All") {
      list = list.filter((p) => p.city === filters.city);
    }

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => a.listedDaysAgo - b.listedDaysAgo);

    return list;
  }, [filters, sort]);

  useEffect(() => setPage(1), [filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-brass">All Listings</span>
          <h1 className="mt-1 font-display text-3xl font-medium text-ink dark:text-porcelain">
            {filtered.length} {filtered.length === 1 ? "Property" : "Properties"} Found
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters((s) => !s)}
            className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft lg:hidden dark:border-white/15 dark:text-porcelain"
          >
            <SlidersHorizontal size={15} /> Filters
          </button>
          <SortDropdown value={sort} onChange={setSort} />
        </div>
      </div>

      <div className="relative mt-6 max-w-md">
        <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft/40" />
        <input
          value={filters.q}
          onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
          placeholder="Search by name, city or location..."
          className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-9 text-sm focus:border-brass focus:outline-none dark:border-white/15 dark:bg-ink-soft dark:text-porcelain"
        />
        {filters.q && (
          <button
            onClick={() => setFilters((f) => ({ ...f, q: "" }))}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft/40 hover:text-ink-soft"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
        <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
          <FilterPanel filters={filters} setFilters={setFilters} resultCount={filtered.length} />
        </div>

        <div>
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : paged.length === 0 ? (
            <EmptyState onReset={() => setFilters({ types: [], priceBuckets: [], bedrooms: [], city: "All", q: "" })} />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paged.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
              </div>
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line py-24 text-center dark:border-white/15">
      <Search size={28} className="text-ink-soft/30" />
      <h3 className="mt-4 font-display text-xl font-medium text-ink dark:text-porcelain">No properties match your filters</h3>
      <p className="mt-1 max-w-sm text-sm text-ink-soft/50 dark:text-porcelain/40">
        Try widening your price range, or clearing a filter to see more results.
      </p>
      <button
        onClick={onReset}
        className="mt-5 rounded-full bg-brass px-5 py-2 text-sm font-medium text-ink hover:bg-brass-light"
      >
        Clear all filters
      </button>
    </div>
  );
}
