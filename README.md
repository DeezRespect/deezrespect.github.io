# Michael Smith — Portfolio Landing

A single-page dark portfolio landing built with **React + Vite + TypeScript + Tailwind CSS + GSAP + Framer Motion + hls.js**.

## Stack

| Concern        | Tool                          |
| -------------- | ----------------------------- |
| Build / dev    | Vite 5                        |
| UI             | React 18 + TypeScript         |
| Styling        | Tailwind CSS 3 (+ animate)    |
| Entrance anim  | GSAP timeline                 |
| Micro-interact | Framer Motion                 |
| Bg video       | hls.js (Mux HLS stream)       |
| Routing        | react-router-dom              |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
npm run typecheck
```

## Design system

Forced dark theme. Tokens live as HSL channels in `src/index.css` (`:root`) and
are exposed to Tailwind in `tailwind.config.js`:

- `bg`, `surface`, `text-primary`, `muted`, `stroke`, `accent`
- Fonts: `font-body` (Inter), `font-display` (Instrument Serif, italic)
- Accent gradient: `linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)` via the
  `.accent-gradient` utility / `bg-accent-gradient`
- Custom animations: `animate-scroll-down`, `animate-role-fade-in`

## Structure

```
src/
├─ main.tsx              # entry + BrowserRouter
├─ index.css            # tokens, keyframes, base styles
├─ pages/Index.tsx      # composes sections
└─ components/
   ├─ Navbar.tsx        # floating pill, scroll shadow, active link
   └─ Hero.tsx          # HLS video, GSAP entrance, role cycle, CTAs
```

Hero, Navbar and the section scaffold are ready; add `Work`, `Resume` and
`contact` sections under `pages/Index.tsx` to extend the page.
