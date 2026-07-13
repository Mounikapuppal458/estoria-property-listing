import { Link } from "react-router-dom";
import { Home, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-porcelain">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <span className="font-display text-xl font-semibold">Estoria</span>
            <p className="mt-3 max-w-xs text-sm text-porcelain/60">
              A curated index of residences and commercial spaces across three
              builders and six landmark developments.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-porcelain/70">
              <li><Link to="/listings" className="hover:text-porcelain">All Listings</Link></li>
              <li><Link to="/listings?type=Villa" className="hover:text-porcelain">Villas</Link></li>
              <li><Link to="/listings?type=Commercial" className="hover:text-porcelain">Commercial</Link></li>
              <li><Link to="/favorites" className="hover:text-porcelain">Saved Favorites</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Builders</h4>
            <ul className="mt-4 space-y-2 text-sm text-porcelain/70">
              <li>Meridian Greens Realty</li>
              <li>Skyline Horizon Developers</li>
              <li>Urban Nest Infra</li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-porcelain/70">
              <li className="flex items-center gap-2"><Phone size={14} className="text-brass" /> +91 90000 00000</li>
              <li className="flex items-center gap-2"><Mail size={14} className="text-brass" /> hello@estoria.example</li>
              <li className="flex items-center gap-2"><MapPin size={14} className="text-brass" /> Hyderabad · Pune · Bengaluru</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-porcelain/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Estoria Property Index. Built for evaluation purposes.</span>
          <span className="flex items-center gap-1.5"><Home size={12} /> Frontend Development Assessment</span>
        </div>
      </div>
    </footer>
  );
}
