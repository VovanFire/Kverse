# KVERSE — K-pop Digital Experience

A premium K-pop portal featuring dark luxury, cyberpunk, and glassmorphism aesthetics, cinematic animations, and an interactive "Industry Map" as its signature element. Built according to the project specification (see `KVERSE_Project_Specification.docx` and `Составление_текстов.docx`).

## Tech Stack

React 18 · Vite · TypeScript · Tailwind CSS · React Router · Zustand · GSAP · Framer Motion · Three.js · Lenis (smooth scroll)

## Running in WebStorm

1. **Open the project**: `File → Open...` → select the `kverse` folder.
2. WebStorm will prompt you to install dependencies — accept it, or run it manually in the WebStorm terminal (`Alt+F12`):
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
   Alternatively, use WebStorm's built-in **npm tool window** (right-hand `npm` panel) and double-click the `dev` script. The project will open at `http://localhost:5173`.
4. **Build for production**:
   ```bash
   npm run build
   npm run preview
   ```

### Prerequisites
- Node.js 18+ (20 LTS recommended)
- npm 9+

## Project Structure

```text
src/
  components/
    layout/ — Header, Footer, Layout (routing + page transitions)
    ui/     — reusable cards, buttons, GlowCard (hover 3D-tilt)
    home/   — homepage sections: Hero (Three.js), Industry Map, etc.
  pages/    — all 19 pages from the specification
  data/     — demo data (fictional idols/groups/companies)
  store/    — Zustand: favorites (persisted in localStorage), settings
  lib/      — data fetching helpers, Lenis hook
  router/   — React Router configuration
```

## What's Already Implemented

- Full routing across all pages from the specification: Home, Idols, Groups, Companies, News, Comebacks, Debuts, Awards, Albums, Concerts, Search, Favorites, Settings, About + individual Idol/Group/Company profiles.
- Design system: color palette, typography (Space Grotesk + Inter), and neon gradients — strictly per the technical specification.
- Hero screen with WebGL particles (Three.js) and GSAP text reveal animations.
- Smooth scrolling (Lenis), page transitions, and card hover animations (Framer Motion).
- "Industry Map" — an interactive SVG diagram showing connections between companies and groups (signature homepage element).
- Favorites persisted in `localStorage` via Zustand.
- Instant client-side search across idols, groups, and companies.
- Catalog populated with real companies and groups: **HYBE** (BTS, TOMORROW X TOGETHER), **SM Entertainment** (aespa, Red Velvet), **YG Entertainment** (BLACKPINK, BABYMONSTER), **JYP Entertainment** (ITZY, Stray Kids) — 45 artists with names, birth dates, positions, and group/company affiliations verified via open sources.
- Artist photos are replaced with gradient placeholders — real images are omitted to avoid copyright infringement.

## Next Steps (per Technical Specification Roadmap)

- Connect a real backend (Supabase/Firebase) to replace `src/data/*.ts`.
- Integrate Cloudinary for images/videos instead of gradient placeholders.
- Implement SSR/SSG for SEO and PWA offline mode (service worker).
- Add automated tests (Vitest + Testing Library).
