import { Link, NavLink } from "react-router-dom";
import { Home, Heart, Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { favorites, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm tracking-wide transition-colors ${
      isActive ? "text-brass" : "text-ink-soft/80 hover:text-ink-soft dark:text-porcelain/70 dark:hover:text-porcelain"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-porcelain/90 backdrop-blur dark:bg-ink/90 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-xl font-semibold tracking-tight text-ink dark:text-porcelain">
            Estoria
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-brass sm:inline">
            Property Index
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/listings" className={linkClass}>Listings</NavLink>
          <NavLink to="/favorites" className={linkClass}>
            <span className="inline-flex items-center gap-1.5">
              <Heart size={15} className={favorites.length ? "fill-brass text-brass" : ""} />
              Favorites {favorites.length > 0 && `(${favorites.length})`}
            </span>
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="rounded-full border border-line p-2 text-ink-soft transition-colors hover:border-brass hover:text-brass dark:border-white/15 dark:text-porcelain/80"
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            className="md:hidden rounded-full border border-line p-2 dark:border-white/15 dark:text-porcelain"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line px-5 py-4 md:hidden dark:border-white/10">
          <div className="flex flex-col gap-4">
            <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/listings" className={linkClass} onClick={() => setOpen(false)}>Listings</NavLink>
            <NavLink to="/favorites" className={linkClass} onClick={() => setOpen(false)}>
              Favorites {favorites.length > 0 && `(${favorites.length})`}
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
