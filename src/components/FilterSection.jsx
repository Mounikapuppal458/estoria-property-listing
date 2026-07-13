import { useNavigate } from "react-router-dom";
import { Building2, Home as HomeIcon, Trees, Briefcase } from "lucide-react";
import { propertyTypes } from "../data/properties";
import { PRICE_BUCKETS, BEDROOM_BUCKETS } from "../utils/format";

const TYPE_ICON = {
  Apartment: Building2,
  Villa: Trees,
  "Independent House": HomeIcon,
  Commercial: Briefcase,
};

export default function FilterSection() {
  const navigate = useNavigate();

  return (
    <section className="border-y border-line bg-porcelain-dim/40 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-brass">Start your search</span>
        <h2 className="mt-2 font-display text-3xl font-medium text-ink dark:text-porcelain">Filter by what matters to you</h2>

        <div className="mt-8">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-wide text-ink-soft/50 dark:text-porcelain/40">Property Type</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {propertyTypes.map((t) => {
              const Icon = TYPE_ICON[t] || Building2;
              return (
                <button
                  key={t}
                  onClick={() => navigate(`/listings?type=${encodeURIComponent(t)}`)}
                  className="corner-frame flex flex-col items-center gap-2 rounded-2xl border border-line bg-white px-4 py-6 text-center transition-colors hover:border-brass dark:border-white/10 dark:bg-ink-soft"
                >
                  <Icon size={22} className="text-brass" />
                  <span className="text-sm font-medium text-ink dark:text-porcelain">{t}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wide text-ink-soft/50 dark:text-porcelain/40">Price Range</p>
            <div className="flex flex-wrap gap-2">
              {PRICE_BUCKETS.map((b) => (
                <button
                  key={b.label}
                  onClick={() => navigate(`/listings?price=${encodeURIComponent(b.label)}`)}
                  className="rounded-full border border-line px-4 py-2 text-xs font-medium text-ink-soft/80 transition-colors hover:border-brass hover:text-brass dark:border-white/15 dark:text-porcelain/70"
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wide text-ink-soft/50 dark:text-porcelain/40">Bedrooms</p>
            <div className="flex flex-wrap gap-2">
              {BEDROOM_BUCKETS.map((b) => (
                <button
                  key={b}
                  onClick={() => navigate(`/listings?bhk=${encodeURIComponent(b)}`)}
                  className="rounded-full border border-line px-4 py-2 text-xs font-medium text-ink-soft/80 transition-colors hover:border-brass hover:text-brass dark:border-white/15 dark:text-porcelain/70"
                >
                  {b} BHK
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
