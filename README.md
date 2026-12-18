# Mywedding — Digital Wedding Invitation

> Undangan pernikahan digital berbasis Next.js dengan tautan undangan personal untuk setiap tamu.

A single-page digital wedding invitation built with Next.js (App Router), React, Tailwind CSS
and Framer Motion. Each guest can receive a personalised link that greets them by name.

**Live site:** https://weddin.my.id

## Showcase

![Walkthrough of the invitation](docs/showcase/promo.gif)

| | | |
|:-:|:-:|:-:|
| ![Hero with countdown](docs/showcase/preview-1.png) | ![Personalised invitation](docs/showcase/preview-2.png) | ![Love story timeline](docs/showcase/preview-3.png) |
| Hero, countdown and invitation card | Personalised link (`/<guest-name>`) | Love story timeline |
| ![Bride and groom](docs/showcase/preview-4.png) | ![Event details](docs/showcase/preview-5.png) | ![Wedding gift](docs/showcase/preview-6.png) |
| Bride & groom introduction | Akad & Resepsi details | Wedding gift (copy account number) |

More screenshots (desktop 1440×900 and mobile 390×844) are in
[`docs/showcase/screenshots/`](docs/showcase/screenshots/).

> Privacy note: the images were captured from the real production build, but every personal
> detail was swapped at capture time for fictional placeholders (couple "Ayu & Bima", parents
> "Bapak Fulan / Ibu Fulanah", sample guest names) and the stock photos were replaced by neutral
> placeholders. The app's own content was not changed.

## Features

- **Animated hero** with the couple's names, wedding date, a live countdown timer and a
  confetti "Open Our Invitation" interaction.
- **Personalised invitations** — `/<guest-name>` and `/invite/<guest-name>` render the same
  invitation addressed to that guest (e.g. `/Budi+Santoso` → “Budi Santoso”). These pages are
  marked `noindex`.
- **Love story timeline** with scroll-driven text reveal (GSAP ScrollTrigger).
- **Couple introduction**, **event details** (Akad & Resepsi, with a Google Maps link),
  **dress code** and a **photo gallery** with a keyboard-accessible lightbox.
- **Wedding wishes** carousel (static content).
- **Wedding gift** section with copy-to-clipboard bank account numbers.
- **Background music** player (starts on the first user interaction, toggle button).
- Sticky header with section navigation and a mobile menu.
- SEO metadata, Open Graph tags, `robots.txt`, `sitemap.xml` and security headers
  (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`).

All invitation content (names, dates, venues, photos, bank accounts) is hard-coded in the
components under `components/organisms/` — edit those files to reuse the template.

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router) · React 19 · TypeScript
- Tailwind CSS 3 (+ `tailwindcss-animate`)
- Framer Motion / Motion, GSAP (ScrollTrigger), canvas-confetti
- `next/font` (Cormorant Garamond and Poppins from Google Fonts, self-hosted and Latin-subset at build time; Lucy Rose as a local font)
- `next/image` (photos are loaded from Unsplash via the image optimizer)

## Getting started

Requirements: Node.js 20+ (tested with Node 22) and npm.

```bash
npm ci          # install dependencies
npm run dev     # start the dev server on http://localhost:3000
```

No environment variables are required.

## Scripts

| Command             | Description                                   |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the development server                  |
| `npm run build`     | Production build (also runs lint + typecheck) |
| `npm start`         | Serve the production build                    |
| `npm run lint`      | ESLint (`next/core-web-vitals`, `next/typescript`) |
| `npm run typecheck` | TypeScript (`tsc --noEmit`)                   |
| `npm test`          | Unit tests with the built-in Node.js test runner |

## Project structure

```
app/
├── layout.tsx            # Root layout, fonts, site metadata
├── page.tsx              # Main invitation (generic greeting)
├── [guest]/page.tsx      # Personalised invitation: /<guest-name>
├── invite/[code]/page.tsx# Personalised invitation: /invite/<guest-name>
├── admin/page.tsx        # Placeholder ("Coming soon"), noindex
├── robots.ts, sitemap.ts, icon.svg, globals.css
components/
├── atoms/                # Typography
├── molecules/            # MusicPlayer
├── organisms/            # Header, Hero, LoveStory, CoupleIntroduction, EventInfo,
│                         # DressCode, Gallery, Wishes, WeddingGift
├── motion/               # LazyMotion provider (framer-motion features load after hydration)
└── templates/            # GuestInvitation (Server Component shell) + DeferredSection
                          # (lazily loaded below-the-fold sections)
src/components/ui/        # Animated UI pieces (timeline, scroll-reveal, blur-text,
                          # animated-testimonials)
lib/                      # cn() helper, guest-name parsing, countdown maths
public/                   # Fonts, hero image, background music
tests/                    # node:test unit tests
```

## Performance

The page is a Server Component shell. On load only the header, hero and music button
hydrate; their entrance animations are plain CSS, so the invitation paints before any
JavaScript runs. Every section below the hero is a client island that is downloaded and
rendered on the visitor's first scroll/tap (or straight away for menu jumps and `#section`
links). GSAP and canvas-confetti are loaded on demand, confetti is drawn from a Web Worker,
and all animations respect `prefers-reduced-motion`.

Lighthouse on the local production build (median of 3 runs): mobile Performance 92 (LCP 0.8 s, TBT ~280 ms, CLS 0),
Accessibility, Best Practices and SEO 100; desktop 100 in all four.

## Deployment

The site is a standard Next.js app and deploys to Vercel (or any Node host) with the default
settings: build command `npm run build`, output handled by Next.js. Security headers are set in
`next.config.ts`.

## License

[MIT](LICENSE) © 2026 Alvin Ahmad (qalvinahmad)
