# Joaquín Hernández — Portfolio

Personal portfolio. Single-page site with a scroll-driven **green → violet** background crossfade and a soft **cursor-spotlight reveal**.

🔗 **Live:** https://deezrespect.github.io

## Stack

- **Vite 5** + **React 18** + **TypeScript**
- **Tailwind CSS 3**
- Deployed to **GitHub Pages** via GitHub Actions

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → /dist
```

## How it works

- **Scroll crossfade** — a fixed violet layer with a green layer on top whose opacity is tied to scroll progress (0 at the top → 1 at the bottom).
- **Cursor spotlight** — a hidden canvas draws a soft radial gradient that follows the eased cursor; it's piped through `toDataURL()` and used as a CSS mask on a second green layer, so green is revealed locally where you point.
- **Section reveals** — each section animates in on scroll via `IntersectionObserver`.

## Structure

```
src/
├─ main.tsx               # entry + router
├─ index.css              # tokens, base styles
├─ pages/Index.tsx        # the page: nav, hero, about, work, contact
└─ components/
   ├─ SpotlightGreen.tsx  # cursor spotlight reveal (canvas mask)
   └─ Reveal.tsx          # scroll-reveal wrapper (IntersectionObserver)
```

## Assets

Background images live in `src/assets/` (`violeta.jpg`, `verde.jpg`). Each layer also has a CSS gradient fallback, so the violet→green effect still reads if an image fails to load.