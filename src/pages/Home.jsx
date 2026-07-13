import Hero from "../components/Hero";
import FilterSection from "../components/FilterSection";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, ShieldCheck, TrendingUp } from "lucide-react";

export default function Home() {
  const featured = [...properties].sort((a, b) => a.listedDaysAgo - b.listedDaysAgo).slice(0, 6);

  const builders = [
    {
      name: "Meridian Greens Realty",
      focus: "Residential apartments & villas in Pune",
      count: properties.filter((p) => p.builder === "Meridian Greens Realty").length,
    },
    {
      name: "Skyline Horizon Developers",
      focus: "Commercial & high-rise residences in Bengaluru",
      count: properties.filter((p) => p.builder === "Skyline Horizon Developers").length,
    },
    {
      name: "Urban Nest Infra",
      focus: "Riverside & urban residences in Hyderabad",
      count: properties.filter((p) => p.builder === "Urban Nest Infra").length,
    },
  ];

  return (
    <div>
      <Hero />
      <FilterSection />

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brass">Freshly Indexed</span>
            <h2 className="mt-2 font-display text-3xl font-medium text-ink dark:text-porcelain">Property Listings</h2>
          </div>
          <Link
            to="/listings"
            className="hidden items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-ink-soft/70 hover:text-brass sm:flex dark:text-porcelain/60"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>

        <Link
          to="/listings"
          className="mt-8 flex items-center justify-center gap-1.5 font-mono text-xs uppercase tracking-wide text-ink-soft/70 hover:text-brass sm:hidden dark:text-porcelain/60"
        >
          View all listings <ArrowRight size={14} />
        </Link>
      </section>

      <section className="border-y border-line bg-white dark:border-white/10 dark:bg-ink-soft">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-brass">Developers on Estoria</span>
          <h2 className="mt-2 font-display text-3xl font-medium text-ink dark:text-porcelain">Meet the Builders</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {builders.map((b) => (
              <div key={b.name} className="corner-frame rounded-2xl border border-line p-6 dark:border-white/10">
                <Building2 className="text-brass" size={22} />
                <h3 className="mt-4 font-display text-lg font-medium text-ink dark:text-porcelain">{b.name}</h3>
                <p className="mt-2 text-sm text-ink-soft/60 dark:text-porcelain/50">{b.focus}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-wide text-brass">{b.count} listings</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          <Feature icon={<ShieldCheck className="text-brass" size={22} />} title="Verified Listings" desc="Every unit is cross-referenced against the builder's official project brochure." />
          <Feature icon={<TrendingUp className="text-brass" size={22} />} title="Transparent Pricing" desc="Indicative pricing shown upfront — no hidden charges, ever." />
          <Feature icon={<Building2 className="text-brass" size={22} />} title="Direct from Builders" desc="Sourced from 3 established developers across 6 landmark projects." />
        </div>
      </section>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div>
      {icon}
      <h3 className="mt-3 font-display text-lg font-medium text-ink dark:text-porcelain">{title}</h3>
      <p className="mt-1.5 text-sm text-ink-soft/60 dark:text-porcelain/50">{desc}</p>
    </div>
  );
}
