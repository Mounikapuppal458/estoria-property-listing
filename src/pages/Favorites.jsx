import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { properties } from "../data/properties";
import { useApp } from "../context/AppContext";
import PropertyCard from "../components/PropertyCard";

export default function Favorites() {
  const { favorites } = useApp();
  const list = properties.filter((p) => favorites.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-brass">Saved</span>
      <h1 className="mt-1 font-display text-3xl font-medium text-ink dark:text-porcelain">Your Favorites</h1>

      {list.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line py-24 text-center dark:border-white/15">
          <Heart size={28} className="text-ink-soft/30" />
          <h3 className="mt-4 font-display text-xl font-medium text-ink dark:text-porcelain">No favorites yet</h3>
          <p className="mt-1 max-w-sm text-sm text-ink-soft/50 dark:text-porcelain/40">
            Tap the heart icon on any listing to save it here for later.
          </p>
          <Link to="/listings" className="mt-5 rounded-full bg-brass px-5 py-2 text-sm font-medium text-ink hover:bg-brass-light">
            Browse Listings
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
        </div>
      )}
    </div>
  );
}
