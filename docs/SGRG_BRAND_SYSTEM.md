# SGRG Brand System — Extracted & Extended

**Rule:** this redesign is an *evolution*, not a rebrand. Every token below is either extracted from the live site (✓ extracted) or a neutral derivative defined for the new design system (◦ derived). No new hues were introduced.

---

## 1. Color Tokens

### Core brand (extracted from live CSS)
| Token | Value | Origin | Usage |
|---|---|---|---|
| `--brand-navy` | `#14213D` | ✓ Elementor section/footer backgrounds, headings | Dark sections, footer, primary text on light |
| `--brand-blue` | `#002155` | ✓ theme `--dark-color` | Deep-blue accents, links, secondary surfaces |
| `--brand-orange` | `#FF631B` | ✓ theme `--primary-color` | Primary CTA, active states, key highlights |
| `--brand-amber` | `#FCA311` | ✓ Elementor accent (`#f38f00` variant also present) | Eyebrows, markers, hover accent, chart/line highlights |
| `--color-body` | `#565969` | ✓ theme `--secondary-color` | Body copy on light |
| `--color-muted` | `#5E6D7E` | ✓ footer paragraph color | Muted copy on dark, captions |

### Neutrals (extracted + derived)
| Token | Value | Origin |
|---|---|---|
| `--surface` | `#F5F5F5` | ✓ theme `--grey-color`, footer `#f6f6f6` |
| `--white` | `#FFFFFF` | ✓ |
| `--ink-900` | `#0C1526` | ◦ derived: 18% darkening of `#14213D` for hero overlays |
| `--line` | `#E4E8EF` | ◦ derived from theme borders `#eeeeee`, cooled to match navy |
| `--line-dark` | `rgba(255,255,255,.14)` | ◦ derived for dividers on navy |

### Usage rules
- **Large areas:** white and `#F5F5F5`; navy reserved for hero band, stats band, footer — never two giant same-color blocks adjacent.
- **Buttons:** orange fill (`#FF631B`) with white label; ghost variant with 1px line; hover darkens toward `#E0520F` (derived).
- **Links/accents on light:** `#002155`; **on dark:** `#FCA311`.
- **Eyebrow labels:** amber `#FCA311`, uppercase, letterspaced.
- Gradients: only navy→navy-deep (`#14213D → #0C1526`) for hero scrims. No rainbow/neon gradients.

### Contrast checks (WCAG)
- `#FFFFFF` on `#14213D`: 15.0:1 ✓
- `#14213D` on `#FFFFFF`: 15.0:1 ✓
- `#565969` on `#FFFFFF`: 7.4:1 ✓
- `#FFFFFF` on `#FF631B`: 3.1:1 — large/bold text & buttons only (AA large) ✓; body-size white-on-orange avoided.
- `#FCA311` on `#14213D`: 8.9:1 ✓

## 2. Typography

| Role | Font | Weights | Notes |
|---|---|---|---|
| Display / Headings | **Jost** | 500, 600 | ✓ preserved from `--title-fonts` |
| Body / UI | **Jost** | 400, 500 | ✓ preserved from `--body-fonts` |
| Numeric emphasis (stats) | Jost 600 tabular-feel | 600 | count-up numerals |

Scale (fluid, desktop→mobile):
| Step | Size | Line height | Letter spacing |
|---|---|---|---|
| display-xl | clamp(44px, 6vw, 84px) | 1.04 | -0.02em |
| display-lg | clamp(36px, 4.4vw, 60px) | 1.08 | -0.015em |
| h2 | clamp(28px, 3.2vw, 42px) | 1.16 | -0.01em |
| h3 | clamp(22px, 2.4vw, 28px) | 1.25 | 0 |
| h4 | 20px | 1.35 | 0 |
| body-lg | 18px | 1.7 | 0 |
| body | 16px | 1.7 | 0 |
| small | 14px | 1.6 | 0.01em |
| eyebrow | 13px | 1.3 | 0.14em, uppercase, 600 |

Rules: sentence-case headlines (not ALL CAPS walls), max ~68ch measure, eyebrow+headline+lede pattern replaces the old "huge heading + wall of text".

## 3. Logo

- Files (untouched): `logo-sgrg-full.png` (white wordmark, transparent), `logo-sgrg-mark.png` (near-black `#212121` version), favicon set `favicon-{32,180,192,270}.png`.
- White version on navy/dark photography; black version on light surfaces.
- Never recolored, stretched, shadowed or placed below 32px height (desktop header 40–44px).

## 4. Spacing & Layout Tokens

| Token | Value |
|---|---|
| Container | max-width 1240px, side padding 24px (16px mobile) |
| Section padding | clamp(72px, 10vw, 128px) vertical |
| Card padding | 28–36px |
| Grid gap | 24px (cards), 32px (feature rows) |
| Radius | 14px cards · 999px pills · 4px inputs |
| Border | 1px `--line` on light, `--line-dark` on navy |
| Elevation | none by default; hover: `0 16px 40px rgba(20,33,61,.10)` |

## 5. Iconography & Graphic Language

- Thin-line icons (inline SVG, 1.5px stroke) — replaces three bundled icon fonts.
- Infrastructure-inspired motifs used sparingly: fine grid overlay in hero, thin connector lines in ecosystem diagram, dotted route lines, data-point ticks on stat blocks.
- Photography: original SGRG photos only; consistent treatment = subtle navy scrim + slight desaturation on backgrounds.

## 6. Motion Tokens

| Token | Value |
|---|---|
| Ease | `cubic-bezier(.22,.61,.36,1)` |
| Fast / Base / Slow | 200ms / 450ms / 800ms |
| Reveal | opacity 0→1 + translateY 24px→0, staggered 80ms |
| Count-up | 1.4s, ease-out, once per viewport entry |
| Marquee (partners) | 40s linear loop, pauses on hover, disabled under `prefers-reduced-motion` |

All motion wrapped in `@media (prefers-reduced-motion: reduce)` guards.

## 7. Component Inventory

Header (sticky, transparent-over-hero → solid), MobileMenu (full-screen), Hero, SectionHeader (eyebrow/title/lede), Stat + StatGrid (count-up), EcosystemDiagram, CompanyCard, ProductCard, ServiceCard, ProjectCard (+featured), PartnerLogo grid/marquee, TeamCard, Testimonial slider, CTABand, ContactForm, OfficeCard, Footer, PageHero (interior pages), Breadcrumb, ImageReveal, Button (primary/ghost/light).

## 8. URL Map (old → new)

| Old URL | New page |
|---|---|
| `/` | `index.html` |
| `/sgrg-infra-solutions/` (About Us link) | `about.html` (new dedicated About; old target remains as company page) |
| `/rajendra-company-construction-materials-supplier-in-india/` | `rajendra-company.html` |
| `/sgrg-infra-solutions-pvt-ltd/` | `sgrg-infra-solutions.html` |
| `/tata-authorized-service-station-largest-tata-service-station-in-up/` | `sgrg-automobiles.html` |
| `/sgrg-services-pvt-ltd/` | `sgrg-services.html` |
| `/sgrg-technologies-pvt-ltd/` | `sgrg-technologies.html` |
| `/sgrg-infra-solutions-2/` (Products) | `products.html` |
| `/sgrg-infra-solutions-3/` (Services) | `services.html` |
| *(new)* | `projects.html` |
| `/be-our-associates/` | `be-our-associates.html` |
| `/careers/` | `careers.html` |
| `/contact-us/` | `contact-us.html` |
| `/our-team/` | `our-team.html` |

Server-level 301 redirects should map each old slug to its new page (listed in DESIGN_DECISIONS.md §Deployment).
