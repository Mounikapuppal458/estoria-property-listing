# Estoria — Real Estate Property Listing Web App

A modern, responsive real estate listing application built with **React 19 + Vite +
Tailwind CSS v4**, featuring search, filters, sorting, favorites, dark mode, and a
detailed property view.

Live data is mocked locally (`src/data/properties.js`) — 18 real unit listings spread
across 6 projects and 3 builders (Meridian Greens Realty, Skyline Horizon Developers,
Urban Nest Infra), the same fictional builders used in the companion RAG assignment,
for a consistent, non-generic dataset.

## Features

**Core requirements**
- Navbar, hero with integrated search, filter section, listings grid, footer
- Search by property name / city / location (dynamic, debounced via state)
- Filters: property type, price range, bedrooms, city
- Sort: price low→high, high→low, newest listings
- Property details page: gallery, description, amenities, full address, contact (UI-only), back button
- Fully responsive (mobile / tablet / desktop)

**Bonus features implemented**
- ❤️ Favorites (in-memory, Context API) with a dedicated `/favorites` page
- 🕓 Recently viewed properties shown on each details page
- 🖼️ Image carousel on the details page (swipeable dots + arrows)
- 🔢 Pagination on the listings grid
- 💀 Skeleton loading state while listings "load"
- 🌘 Dark mode toggle
- 🔔 Toast notifications (favorite add/remove, contact agent)
- 🚫 Custom 404 page
- 🗂️ Empty-state UI when filters return no results
- Signature **corner-frame** hover detail on every card — a small architectural/blueprint
  motif that ties into the real-estate subject matter

## Tech Stack

- React 19, React Router 7
- Tailwind CSS v4 (CSS-first config, `@theme` tokens — no `tailwind.config.js` needed)
- Framer Motion (scroll-reveal, image transitions)
- Lucide React (icons)
- react-hot-toast (notifications)
- Vite 8

## Project Structure

```
src/
  components/     Navbar, Footer, Hero, PropertyCard, FilterPanel, Controls, SkeletonCard
  pages/          Home, Listings, PropertyDetails, Favorites, NotFound
  context/        AppContext — favorites, recently viewed, theme (in-memory state)
  data/           properties.js — mock dataset
  utils/          format.js — INR price formatting, price/bedroom buckets, date helpers
```

## Local Setup

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

```bash
npm run build      # production build -> dist/
npm run preview    # preview the production build locally
```

## Deployment (Vercel — free, recommended)

1. Push this project to a public GitHub repository.
2. Go to https://vercel.com → **Add New Project** → import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Click **Deploy**. Vercel will give you a public `*.vercel.app` URL.

### Alternative: Netlify
1. Push to GitHub, then go to https://app.netlify.com → **Add new site → Import an
   existing project**.
2. Build command: `npm run build`, publish directory: `dist`.
3. Deploy — Netlify gives a public `*.netlify.app` URL.

No environment variables or backend are required — this app is fully static and uses
mock data, exactly as permitted by the assessment (Option 3: local JSON/mock data).

## Notes on data source

Per the assessment's "Option 3 / Option 4" allowance, this app uses a local mock
dataset rather than a live backend, so it can be deployed as a pure static site with
zero configuration. The data layer (`src/data/properties.js`) is isolated from the UI,
so swapping in a real API or backend later only requires changing that one file / adding
a fetch call — no component changes needed.
