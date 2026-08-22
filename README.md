# SGRG Group — Corporate Website

> **Building India's Infrastructure Backbone** — A modern, performant, and interactive digital presence for one of India's leading infrastructure conglomerates with 25+ years of excellence.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![Lenis](https://img.shields.io/badge/Lenis-1-FF6B35?style=for-the-badge)](https://lenis.darkroom.engineering/)

---

## 🎯 Overview

This is the official corporate website for **SGRG Group** — a diversified infrastructure conglomerate operating across five specialized verticals:

| Vertical | Focus | Scale |
|----------|-------|-------|
| **Rajendra & Company** | Construction materials trading & supply | 500+ owned trucks, 25+ years |
| **SGRG Infra Solutions** | Aggregate & fly ash transportation | 1000+ affiliated trucks |
| **SGRG Automobiles** | Tata Motors authorized CV workshop | Largest in Uttar Pradesh |
| **SGRG Services** | Consumer brand distribution (Oppo, Philips, Usha, VU, Zebronics) | UP & Uttarakhand coverage |
| **SGRG Technologies** | Sentio Mind — AI behavioural intelligence platform | Cross-industry insights |

---

## ✨ Features

### 🎨 Design System
- **Custom brand palette** extracted from legacy identity (Navy `#14213D`, Blue `#002155`, Orange `#FF631B`, Amber `#FCA311`)
- **Fluid typography** using `clamp()` for responsive scaling
- **Glassmorphism utilities** (dark, light, navy variants)
- **Ambient mesh gradients** for atmospheric backgrounds
- **Reduced motion** support for accessibility

### 🚀 Interactive Components
- **Hero Section** — Particle canvas background, animated metric chips, gradient text
- **Bento Grid Ecosystem** — CSS Grid layout with 5 company cards (featured, mid, compact, wide)
- **Corridor Map** — Interactive SVG map with clickable nodes, animated corridors, live telemetry panel
- **Operations Ticker** — Marquee-style scrolling metrics
- **Stats Band** — Count-up animations on scroll
- **Project Deck** — Horizontal scroll carousel of verified mega-projects
- **Partner Grid** — Brand logo showcase with hover effects
- **Testimonials** — Auto-rotating carousel with keyboard navigation
- **Team Section** — Leadership cards with hover interactions

### ⚡ Performance & UX
- **Smooth scrolling** via Lenis
- **Scroll progress indicator** fixed at top
- **Scroll-triggered animations** using Framer Motion's `Reveal` component
- **Image optimization** with Next.js `Image` component
- **Font optimization** with `next/font/google` (Jost)
- **Static exports** ready for CDN deployment

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript 5 (Strict mode) |
| **UI Library** | React 19 |
| **Styling** | Tailwind CSS 4 (CSS-first config) |
| **Animation** | Framer Motion 12 |
| **Scroll** | Lenis 1 |
| **Icons** | Lucide React |
| **Linting** | ESLint 9 (Next.js config) |
| **Deployment** | Vercel (static export) |

---

## 📁 Project Structure

```
web/
├── public/
│   └── images/                 # Static assets (hero, company photos, logos)
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout with providers
│   │   ├── page.tsx            # Homepage composition
│   │   ├── globals.css         # Design system & utilities
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── services/page.tsx
│   │   ├── team/page.tsx
│   │   ├── associates/page.tsx
│   │   ├── careers/page.tsx
│   │   └── companies/[slug]/page.tsx
│   ├── components/
│   │   ├── home/               # Homepage sections
│   │   │   ├── Hero.tsx
│   │   │   ├── BentoEcosystem.tsx
│   │   │   ├── CorridorMap.tsx
│   │   │   ├── OperationsTicker.tsx
│   │   │   ├── StatsBand.tsx
│   │   │   ├── ProjectDeck.tsx
│   │   │   ├── PartnerGrid.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── TeamSection.tsx
│   │   │   ├── CTABand.tsx
│   │   │   ├── Ecosystem.tsx
│   │   │   └── ParticleCanvas.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── LenisProvider.tsx
│   │   ├── motion/
│   │   │   └── Reveal.tsx      # Scroll-triggered animation wrapper
│   │   └── ui/
│   │       ├── SectionHeading.tsx
│   │       ├── ScrollProgressBar.tsx
│   │       └── CountUp.tsx
│   ├── data/                   # Typed content collections
│   │   ├── site.ts             # Site config, nav, stats, contacts
│   │   ├── companies.ts        # 5 vertical definitions
│   │   ├── team.ts             # Leadership team
│   │   ├── services.ts         # Service offerings by audience
│   │   ├── projects.ts         # Verified mega-projects
│   │   ├── products.ts
│   │   ├── partners.ts
│   │   └── testimonials.ts
│   └── lib/
│       ├── utils.ts            # Class name utilities
│       └── motion.ts           # Framer Motion variants
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+
- pnpm (recommended) or npm/yarn

### Installation

```bash
# Navigate to web directory
cd web

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build (static export) |
| `pnpm start` | Preview production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | TypeScript type checking |

---

## 🎨 Design System Reference

### Colors
```css
--color-brand-navy:   #14213D;  /* Primary dark */
--color-brand-blue:   #002155;  /* Accent blue */
--color-brand-orange: #FF631B;  /* Primary CTA */
--color-brand-amber:  #FCA311;  /* Highlight/accent */
--color-ink-900:      #0C1526;  /* Deep background */
--color-body:         #565969;  /* Body text */
--color-muted:        #5E6D7E;  /* Muted text */
--color-surface:      #F5F5F5;  /* Light surface */
--color-line:         #E4E8EF;  /* Borders */
--color-orange-hover: #E0520F;  /* Hover state */
```

### Spacing & Radius
```css
--spacing-section: clamp(72px, 10vw, 128px);
--spacing-container: 1240px;
--radius-card: 14px;
--radius-pill: 999px;
--radius-input: 4px;
--ease-smooth: cubic-bezier(0.22, 0.61, 0.36, 1);
```

### Utility Classes
| Class | Purpose |
|-------|---------|
| `.container` | Max-width centered wrapper |
| `.section-pad` | Vertical section spacing |
| `.text-display-xl` — `.text-eyebrow` | Fluid typography scale |
| `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-light` | Button primitives |
| `.card`, `.card-dark` | Elevated card styles |
| `.glass-dark`, `.glass-light`, `.glass-navy` | Glassmorphism |
| `.bg-mesh-dark`, `.bg-mesh-light` | Ambient backgrounds |
| `.animate-marquee` | Infinite horizontal scroll |
| `.grid-overlay` | Subtle grid pattern |

---

## 🧩 Key Components

### `Reveal` (Scroll Animations)
```tsx
import { Reveal } from "@/components/motion/Reveal";

<Reveal direction="up" delay={0.2}>
  <YourComponent />
</Reveal>
```
Props: `direction` (up/down/left/right), `delay`, `duration`, `once`

### `SectionHeading`
```tsx
import { SectionHeading } from "@/components/ui/SectionHeading";

<SectionHeading
  eyebrow="Category Label"
  title="Main Section Title"
  description="Supporting description text"
  dark={false}
/>
```

### `CountUp`
```tsx
import { CountUp } from "@/components/ui/CountUp";

<CountUp end={2500} duration={2.5} suffix="+" />
```

---

## 📸 Screenshots

> *Add screenshots here when available*

```
public/screenshots/
├── hero.png
├── bento-ecosystem.png
├── corridor-map.png
├── projects-deck.png
└── mobile-home.png
```

---

## 🌐 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel
3. Framework preset: **Next.js**
4. Build command: `pnpm build`
5. Output directory: `out` (static export)

### Static Export
```bash
pnpm build
# Output in web/out/
```

The `next.config.ts` is configured for static export with `output: 'export'`.

---

## ♿ Accessibility

- Semantic HTML5 structure
- ARIA labels on interactive elements
- Focus-visible states
- Reduced motion media query support
- Color contrast ratios (WCAG AA)
- Keyboard navigation for all interactive components
- Alt text for all images

---

## 📄 License

Private repository — All rights reserved by SGRG Group.

---

## 🤝 Contributing

This is a private corporate project. For internal development:

1. Create feature branch from `main`
2. Make changes with TypeScript strict mode
3. Run `pnpm lint && pnpm typecheck`
4. Submit PR for review

---

## 📞 Contact

**SGRG Group**
- **Head Office:** 128/1111, Y-Block, Kidwai Nagar, Kanpur, U.P. 208011
- **Corporate Office:** Office 903–904, Shalimar Iridium, Vibhuti Khand, Gomti Nagar, Lucknow, U.P. 226010
- **Phone:** +91 9151012873
- **Email:** enquiry@sgrg.in
- **Careers:** hr@sgrg.in
- **LinkedIn:** [linkedin.com/company/sgrg-group](https://linkedin.com/company/sgrg-group)
- **Instagram:** [instagram.com/sgrg.group](https://www.instagram.com/sgrg.group/)

---

> Built with precision for India's infrastructure backbone. 🏗️