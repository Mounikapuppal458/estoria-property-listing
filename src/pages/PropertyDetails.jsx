import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Heart, BedDouble, Bath, Ruler, MapPin, Phone,
  Check, ChevronLeft, ChevronRight,
} from "lucide-react";
import toast from "react-hot-toast";
import { properties } from "../data/properties";
import { useApp } from "../context/AppContext";
import { formatINR, formatArea, timeAgo } from "../utils/format";
import PropertyCard from "../components/PropertyCard";

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite, addRecentlyViewed, recentlyViewed } = useApp();
  const [activeImg, setActiveImg] = useState(0);

  const property = properties.find((p) => p.id === id);

  useEffect(() => {
    if (property) {
      addRecentlyViewed(property.id);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!property) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="font-display text-2xl text-ink dark:text-porcelain">Property not found</h1>
        <p className="mt-2 text-sm text-ink-soft/60 dark:text-porcelain/50">
          This listing may have been removed or the link is incorrect.
        </p>
        <Link to="/listings" className="mt-6 inline-block rounded-full bg-brass px-5 py-2 text-sm font-medium text-ink">
          Browse all listings
        </Link>
      </div>
    );
  }

  const fav = isFavorite(property.id);
  const similar = properties
    .filter((p) => p.id !== property.id && (p.project === property.project || p.city === property.city))
    .slice(0, 3);

  const recentOthers = properties.filter((p) => recentlyViewed.includes(p.id) && p.id !== property.id).slice(0, 3);

  function nextImg() { setActiveImg((i) => (i + 1) % property.images.length); }
  function prevImg() { setActiveImg((i) => (i - 1 + property.images.length) % property.images.length); }

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-ink-soft/60 hover:text-brass dark:text-porcelain/50"
      >
        <ArrowLeft size={14} /> Back
      </button>

      <div className="mt-4 relative overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImg}
            src={property.images[activeImg]}
            alt={property.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="h-[340px] w-full object-cover sm:h-[440px]"
          />
        </AnimatePresence>

        {property.images.length > 1 && (
          <>
            <button onClick={prevImg} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:scale-105">
              <ChevronLeft size={18} />
            </button>
            <button onClick={nextImg} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:scale-105">
              <ChevronRight size={18} />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {property.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`h-1.5 rounded-full transition-all ${i === activeImg ? "w-6 bg-brass" : "w-1.5 bg-white/70"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-brass">{property.builder}</span>
              <h1 className="mt-1 font-display text-3xl font-medium text-ink dark:text-porcelain">{property.name}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-soft/60 dark:text-porcelain/50">
                <MapPin size={14} /> {property.location}
              </p>
            </div>
            <button
              onClick={() => {
                toggleFavorite(property.id);
                toast(fav ? "Removed from favorites" : "Added to favorites", { icon: fav ? "💔" : "❤️" });
              }}
              className="flex shrink-0 items-center gap-2 rounded-full border border-line px-4 py-2 text-sm dark:border-white/15"
            >
              <Heart size={15} className={fav ? "fill-brass text-brass" : ""} /> Save
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-line bg-white p-5 dark:border-white/10 dark:bg-ink-soft sm:grid-cols-4">
            {property.bedrooms > 0 && (
              <Stat icon={<BedDouble size={18} className="text-brass" />} label="Bedrooms" value={property.bedrooms} />
            )}
            <Stat icon={<Bath size={18} className="text-brass" />} label="Bathrooms" value={property.bathrooms} />
            <Stat icon={<Ruler size={18} className="text-brass" />} label="Area" value={formatArea(property.area)} />
            <Stat icon={<MapPin size={18} className="text-brass" />} label="City" value={property.city} />
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl font-medium text-ink dark:text-porcelain">Full Address</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft/70 dark:text-porcelain/60">{property.fullAddress}</p>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl font-medium text-ink dark:text-porcelain">Description</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft/70 dark:text-porcelain/60">{property.description}</p>
            <p className="mt-2 font-mono text-xs text-brass">{timeAgo(property.listedDaysAgo)}</p>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl font-medium text-ink dark:text-porcelain">Amenities</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {property.amenities.map((a) => (
                <div key={a} className="flex items-center gap-2 text-sm text-ink-soft/70 dark:text-porcelain/60">
                  <Check size={14} className="shrink-0 text-brass" /> {a}
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-line bg-white p-6 dark:border-white/10 dark:bg-ink-soft lg:sticky lg:top-24">
          <p className="font-mono text-xs uppercase tracking-wide text-ink-soft/50 dark:text-porcelain/40">Price</p>
          <p className="mt-1 font-display text-3xl font-semibold text-ink dark:text-porcelain">{formatINR(property.price)}</p>
          <button
            onClick={() => toast.success("This is a UI-only demo — the agent has been notified!")}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brass py-3 text-sm font-medium text-ink hover:bg-brass-light"
          >
            <Phone size={15} /> Contact Agent
          </button>
          <p className="mt-3 text-center text-xs text-ink-soft/40 dark:text-porcelain/30">UI only — no call will be placed</p>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-medium text-ink dark:text-porcelain">Similar Properties</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
          </div>
        </section>
      )}

      {recentOthers.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-medium text-ink dark:text-porcelain">Recently Viewed</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentOthers.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="flex flex-col items-start gap-1">
      {icon}
      <span className="font-display text-base font-medium text-ink dark:text-porcelain">{value}</span>
      <span className="font-mono text-[10px] uppercase tracking-wide text-ink-soft/40 dark:text-porcelain/30">{label}</span>
    </div>
  );
}
