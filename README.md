# Satria — Portfolio

Personal portfolio for Satria, art-directed as **Ink & Blush**: warm near-black, bone type and one controlled blush accent taken from Cuking, the pixel tuxedo cat.

Built with Next.js (App Router) + TypeScript, Tailwind CSS v4, React Three Fiber / Three.js, Framer Motion, Lenis and Lucide. The hero badge is the real [React Bits Lanyard](https://reactbits.dev), installed through shadcn and kept untouched.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
npx tsc --noEmit # type-check
```

> The project was authored on a slow USB drive, so dependencies were installed and built in a local mirror. On a normal disk `npm install` works as usual.

## What is in the page

| Section  | File | Notes |
| -------- | ---- | ----- |
| Navbar   | `src/components/layout/Navbar.tsx` | Sticky, blurs on scroll, scroll-spy active states, mobile menu |
| Hero     | `src/components/sections/Hero.tsx` | Availability pill, headline, rotating role, CTAs, Lanyard badge, Cuking + editorial ticker |
| About    | `src/components/sections/About.tsx` | Portrait (placeholder until supplied), intro, "What I do" list, quick facts |
| Skills   | `src/components/sections/Skills.tsx` | Four groups as chips — no percentage bars |
| Projects | `src/components/sections/Projects.tsx` | Editorial grid driven by `src/data/projects.ts` |
| Mascot   | `src/components/sections/Mascot.tsx` | Cuking's stage: click to pet, speech bubble, pixel hearts, alpha WebM animation |
| Contact  | `src/components/sections/Contact.tsx` | Email, copy button, GitHub / Instagram / Email links, desktop-only WebGL pixel star |
| Footer   | `src/components/layout/Footer.tsx` | Current year, socials, back to top |

## Editing content

Everything personal lives in `src/data/`:

- `profile.ts` — name, roles, intro, about copy, mascot lines, email, socials, ticker words.
- `projects.ts` — project entries and their grid layout (`wide`, `tall` or `cinema`).
- `stack.ts` — the four skill groups and their chips.
- `assets.ts` — asset paths and expected dimensions.

No personal facts were invented. Sample projects are flagged `isSample: true` and carry no links; replace them with real work.

## Assets

Only the supplied mascot files are real imagery. Everything else is either a clearly-labelled SVG placeholder that swaps itself out automatically, or an R3F/CSS drawing. See [`public/assets/README.md`](public/assets/README.md) for the full list, expected filenames and sizes.

Quick version — drop these files in and they appear with no code changes:

| File | Used for | Suggested size |
| ---- | -------- | -------------- |
| `public/assets/lanyard/card.png` | Front of the hero badge | 1024 x 1440 (5:7) |
| `public/assets/lanyard/card-back.png` | Optional back of the badge (falls back to front) | 1024 x 1440 |
| `public/assets/lanyard/lanyard.png` | Woven strap artwork (horizontal strip) | ~1024 x 192 |
| `public/assets/profile/profile.png` | About portrait | 1000 x 1250 (4:5) |
| `public/assets/projects/project-01.png` | Project 01 preview | 1600 x 1000 |
| `public/assets/projects/project-02.png` | Project 02 preview | 1000 x 1250 |
| `public/assets/projects/project-03.png` | Project 03 preview | 1600 x 900 |

How the swap works: `src/lib/useAsset.ts` asks `/api/assets` once. That route checks the real paths on the server with `fs.existsSync`, so the browser gets a simple list of which files exist. Existing files replace their placeholders; missing optional files stay as placeholders and never log 404s to the console. New files are picked up on the next page load, no rebuild needed.

## Lanyard notes

- Installed with `npx shadcn@latest add @react-bits/Lanyard-TS-TW`; the registry mapping is in `components.json`.
- `src/components/Lanyard.tsx` is the original component, unmodified. ESLint exempts it from `react-hooks/refs` in `eslint.config.mjs` because of its upstream ref-during-render pattern.
- `src/components/three/LanyardWrapper.tsx` only wraps it: dynamic import (no SSR), loading skeleton, asset resolution, responsive props (`size` 0.6 desktop / 0.58 mobile, centered anchor, reduced-motion disables breeze) and a static image fallback when WebGL is unavailable.

## Motion and accessibility

- Lenis smooth scrolling is disabled for `prefers-reduced-motion`; anchor links still work.
- Hero entrance is CSS keyframes timed to the short intro curtain (plays once per session, skipped for reduced motion).
- Framer Motion powers scroll reveals, the role rotator, the mobile menu and Cuking's speech bubble.
- Reduced motion turns off floating, jiggle, hearts, marquee movement and the Lanyard breeze.
- Semantic landmarks, skip link, visible focus rings, `aria-current` on the active nav item and alt text on real imagery.

## Tech notes

- `PixelStarScene` (React Three Fiber + drei `Instances`) renders a 33-cube pixel sparkle in Contact on desktop only; it pauses when off-screen. GSAP is intentionally not used.
- `CurrentYear` reads the year on the client via `useSyncExternalStore` so Next's Cache Components prerender stays static.
- Cuking's `kucing.webm` uses VP9 alpha; Safari-like browsers ignore VP9 alpha, so they keep the PNG and only jiggle.

## Project layout

```
public/assets/         mascot, placeholders (see its README)
src/app/               layout, page, globals.css, icon.svg
src/components/
  Lanyard.tsx          vendored React Bits component (untouched)
  layout/              Navbar, Footer, CurrentYear
  providers/           SmoothScroll, IntroLoader, MotionProvider
  sections/            Hero, About, Skills, Projects, Mascot, Contact (+ client parts)
  three/               LanyardWrapper, PixelStarScene
  ui/                  Reveal, SectionIntro, Ticker, OrbitBadge, BrandIcon, ...
src/data/              profile, projects, stack, assets
src/lib/               hooks, useAsset, utils
```
