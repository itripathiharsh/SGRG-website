# REBUILD ARCHITECTURE — SGRG Ground-Up Reconstruction (2026)

**Status:** reference implementation preserved in `/legacy/`; this document governs the new build in `/web/`.
**Identity rule:** logo, palette (`#14213D` / `#002155` / `#FF631B` / `#FCA311`), Jost typography, team photographs, partner logos and all audited facts are locked. Only the digital experience is rebuilt.

---

## 1. Framework Choice

**Next.js (App Router) + TypeScript (strict).**

| Why | Detail |
|---|---|
| App Router | File-system routing, nested layouts, native `metadata` API, RSC-first rendering |
| Static output | `output: 'export'` → deployable on the same commodity hosting as the legacy site; no server runtime required |
| Performance | React Server Components ship near-zero JS by default; only interactive islands are client components |
| SEO | Per-route metadata, `sitemap.ts`, `robots.ts`, JSON-LD, semantic SSR HTML |
| Ecosystem | next/image lazy-loading + sizing, next/font self-hosted Google fonts |

## 2. Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 15 (App Router) | static export |
| Language | TypeScript, `strict: true` | |
| Styling | Tailwind CSS v4 | CSS-first `@theme` tokens in `globals.css`; zero scattered magic values |
| Animation | Motion for React (`motion/react`) | entrances, scroll reveals, layout/hover transitions, AnimatePresence sliders |
| Smooth scroll | Lenis | rAF-driven, disabled under `prefers-reduced-motion` |
| Icons | lucide-react | inline SVG tree-shaken; **no icon fonts** |
| Fonts | next/font/google — Jost 400/500/600 | self-hosted at build, `display: swap`, no CLS |
| Images | next/image | lazy below-fold, explicit dimensions; assets pre-compressed into `public/images/` |

GSAP: intentionally not installed — Motion covers every required timeline/scroll pattern here.

## 3. Routing Architecture

```
/                        Home (narrative one-pager)
/about                   About the group
/companies/[slug]        5 static company pages (generateStaticParams)
/products                Materials catalogue
/services                Services experience
/projects                Key projects gallery
/careers                 Careers
/associates              Be Our Associate
/contact                 Contact
/team                    Our Team
not-found.tsx            404
sitemap.ts / robots.ts   Generated at build
```

Legacy URL redirects are documented in DESIGN_DECISIONS.md §8 and map onto these routes (host-level 301s).

## 4. Component Architecture

```
src/
├─ app/                      routes, layouts, template.tsx (page transition), globals.css
├─ components/
│  ├─ layout/    Header, MobileMenu, Footer, SmoothScroll, PageTransition(template)
│  ├─ ui/        Button, Eyebrow, SectionHeading, GlassCard, Breadcrumb, PageHero,
│  │             Logo, Icon paths via lucide
│  ├─ motion/    Reveal, Stagger, TextReveal, Parallax, CountUp, MagneticButton
│  ├─ home/      Hero, StatsBand, Ecosystem, CompanyShowcase, ProductsPreview,
│  │             ProjectsGallery, PartnerGrid, TeamSection, Testimonials, CTABand
│  └─ forms/     ContactForm (client island: validation + mailto handoff)
├─ data/         site.ts, companies.ts, products.ts, services.ts, projects.ts,
│                team.ts, partners.ts, testimonials.ts   ← single source of content
└─ lib/          cn(), motion presets
```

Rules: components are data-driven props-in; no page hardcodes facts that exist in `/data`. Server Components by default; `"use client"` only for Header/MobileMenu/motion islands/forms/sliders.

## 5. Design Tokens (Tailwind v4 `@theme`)

```
COLORS      navy #14213D · blue #002155 · ink #0C1526 · orange #FF631B · orange-deep #E0520F
            amber #FCA311 · body #565969 · muted #5E6D7E · surface #F5F5F5 · line #E4E8EF
TYPE        display-xl/-lg, h1–h4, body-lg/body/small, eyebrow, label (fluid clamp() scale, Jost)
SPACING     section-y clamp(72px→128px), container 1240px, gutter 24/16px
RADIUS      sm 10 · md 16 · lg 24 · pill 999
GLASS       glass-dark  rgba(12,21,38,.55)+blur(20px)+border white/12
            glass-light rgba(255,255,255,.72)+blur(20px)+border navy/8
            glass-navy  rgba(20,33,61,.45)+blur(18px)   (on-image overlays)
SHADOW      soft / medium / floating (navy-tinted)
MOTION      fast .2s · normal .45s · slow .8s · dramatic 1.1s · ease [cubic-bezier(.22,.61,.36,1)]
```

Glass usage budget (brief §5): header when scrolled, mobile menu, hero chip, stat panels, project metadata chips, team info layer, testimonial avatar, contact cards, dropdown panels, floating CTA. Everything else stays solid.

## 6. Animation Architecture

- **Entrance choreography (hero):** timed sequence 0ms bg → 200ms header settle → 400ms eyebrow → 600ms headline line-by-line (clip-path rise) → 900ms lede → 1100ms CTA → 1300ms visual parallax begins.
- **Scroll:** `Reveal` (IntersectionObserver via Motion `whileInView`, once), `Stagger` for card groups, `Parallax` (useScroll+useTransform, GPU transforms only), ecosystem SVG connectors animate stroke-dashoffset on first view.
- **Count-up:** custom hook, ease-out cubic, fires once at 50% visibility; renders final value instantly under reduced motion.
- **Page transitions:** `template.tsx` enter-only fade/rise 400ms (no fake loading screens).
- **Reduced motion:** every animated primitive checks `useReducedMotion()`; Lenis disabled; reveals render visible.

## 7. Responsive Strategy

Mobile-experience design, not shrink-to-fit: full-screen glass mobile menu; stats 2×2; product rail becomes snap-scroll carousel; asymmetric company grid re-stacks in intentional order; team portraits remain large; type scale fluid via clamp. Breakpoints verified: 375 / 390 / 768 / 1024 / 1280 / 1440 / 1920.

## 8. Image Strategy

Original SGRG assets only. Pre-processing pipeline (done once, committed): photos >300KB converted to JPEG q82 (hero 4.6MB PNG → ~350KB JPG); logos/icons keep PNG/SVG/alpha. next/image provides lazy-load + aspect boxes (no CLS). `images.unoptimized` set because of static export — compensated by the pre-compression step.

## 9. Performance Strategy

RSC-first (most sections render to HTML with no JS), client JS limited to header/menu/forms/motion primitives, single font family self-hosted, no jQuery/Slider Revolution/icon-fonts/carousels libraries, GPU-friendly transform/opacity animations only, IntersectionObserver-based triggers (no scroll handlers), code-split route bundles automatically.

## 10. Accessibility Strategy

Semantic landmarks, one H1 per route, labelled controls, visible focus rings (amber), keyboard-operable menu/dropdowns/testimonial dots, aria-live form status, alt text from data files, contrast-checked pairings (BRAND_SYSTEM §1), glass never used behind body-size text without a solid-enough surface, full reduced-motion support.

## 11. SEO Strategy

Per-page `metadata` (title/description/canonical/OG/Twitter), Organization + Person JSON-LD, generated sitemap.xml + robots.txt, stable routes matching the documented redirect map, correct heading hierarchy, descriptive alt text.

## 12. Content Integrity

All copy sourced from `/docs/*` audit files via `/web/src/data/*`. Flagged items preserved verbatim with internal TODO markers: PNC "22494 Cr" figure and Kanpur plot number (see CONTENT_REVIEW.md §A/§D). No invented employees, projects, statistics, testimonials or benefits.
