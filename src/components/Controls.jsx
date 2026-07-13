import { ChevronLeft, ChevronRight } from "lucide-react";

export function SortDropdown({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink-soft focus:border-brass focus:outline-none dark:border-white/15 dark:bg-ink-soft dark:text-porcelain"
    >
      <option value="newest">Newest Listings</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
    </select>
  );
}

export function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <button
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className="rounded-full border border-line p-2 disabled:opacity-30 dark:border-white/15"
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`h-9 w-9 rounded-full font-mono text-sm transition-colors ${
            p === page ? "bg-brass text-ink" : "text-ink-soft/70 hover:bg-porcelain-dim dark:text-porcelain/60 dark:hover:bg-white/10"
          }`}
        >
          {p}
        </button>
      ))}
      <button
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        className="rounded-full border border-line p-2 disabled:opacity-30 dark:border-white/15"
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
