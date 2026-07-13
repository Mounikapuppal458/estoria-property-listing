import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { properties } from "../data/properties";

export default function Hero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const stats = [
    { label: "Listings", value: properties.length },
    { label: "Builders", value: 3 },
    { label: "Cities", value: 3 },
  ];

  function handleSearch(e) {
    e.preventDefault();
    navigate(query.trim() ? `/listings?q=${encodeURIComponent(query.trim())}` : "/listings");
  }

  return (
    <section className="relative overflow-hidden bg-ink text-porcelain">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <svg className="h-full w-full" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-20 lg:px-8 lg:pb-28 lg:pt-28">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-brass">
          Meridian · Skyline · Urban Nest
        </span>
        <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          Every listing, floor plan and finish —
          <span className="text-brass"> indexed in one place.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base text-porcelain/70">
          Browse residences and commercial spaces across six landmark developments
          in Pune, Bengaluru and Hyderabad. Filter by budget, size and builder to
          find the one built for you.
        </p>

        <form
          onSubmit={handleSearch}
          className="mt-10 flex max-w-xl items-center gap-2 rounded-full border border-white/15 bg-white/5 p-2 backdrop-blur"
        >
          <Search size={18} className="ml-3 shrink-0 text-porcelain/50" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search by name, city, or location..."
            className="w-full bg-transparent py-2 text-sm text-porcelain placeholder:text-porcelain/40 focus:outline-none"
          />
          <button
            type="submit"
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-brass px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-brass-light"
          >
            Search <ArrowRight size={14} />
          </button>
        </form>

        <div className="mt-14 flex gap-10 border-t border-white/10 pt-8">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl font-medium text-brass">{s.value}</div>
              <div className="mt-1 font-mono text-xs uppercase tracking-widest text-porcelain/50">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
