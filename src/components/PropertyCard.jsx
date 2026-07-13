import { Link } from "react-router-dom";
import { Heart, BedDouble, Bath, Ruler, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { formatINR, formatArea, timeAgo } from "../utils/format";
import toast from "react-hot-toast";

export default function PropertyCard({ property, index = 0 }) {
  const { isFavorite, toggleFavorite } = useApp();
  const fav = isFavorite(property.id);

  function handleFavClick(e) {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(property.id);
    toast(fav ? "Removed from favorites" : "Added to favorites", {
      icon: fav ? "💔" : "❤️",
      style: { fontSize: "13px" },
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Link
        to={`/property/${property.id}`}
        className="corner-frame group block overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-white/10 dark:bg-ink-soft"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-porcelain backdrop-blur">
            {property.type}
          </div>
          <button
            onClick={handleFavClick}
            aria-label="Toggle favorite"
            className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow transition-transform hover:scale-110 dark:bg-ink/80"
          >
            <Heart size={16} className={fav ? "fill-brass text-brass" : "text-ink-soft dark:text-porcelain"} />
          </button>
          <div className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-3 py-1.5 font-mono text-sm font-semibold text-ink shadow dark:bg-ink/90 dark:text-porcelain">
            {formatINR(property.price)}
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-display text-lg font-medium leading-snug text-ink group-hover:text-brass dark:text-porcelain">
            {property.name}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-ink-soft/60 dark:text-porcelain/50">
            <MapPin size={12} /> {property.location}
          </p>

          <div className="mt-4 flex items-center gap-4 border-t border-line pt-3 text-xs text-ink-soft/70 dark:border-white/10 dark:text-porcelain/60">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1"><BedDouble size={14} /> {property.bedrooms} Bed</span>
            )}
            <span className="flex items-center gap-1"><Bath size={14} /> {property.bathrooms} Bath</span>
            <span className="flex items-center gap-1"><Ruler size={14} /> {formatArea(property.area)}</span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-brass">{timeAgo(property.listedDaysAgo)}</p>

          <span className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full border border-line py-2 text-xs font-medium uppercase tracking-wide text-ink-soft/80 transition-colors group-hover:border-brass group-hover:bg-brass group-hover:text-ink dark:border-white/15 dark:text-porcelain/70">
            View Details
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
