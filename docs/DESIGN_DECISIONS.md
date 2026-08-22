# Design Decisions — SGRG Website Modernization 2026

**North star:** *"Same SGRG. Same brand. Same credibility. Completely modern digital experience."*

---

## 1. Technology Choice

Static HTML + CSS + vanilla JS (no framework, no build step).

| Reason | Detail |
|---|---|
| Speed | Zero JS framework overhead; one stylesheet (~30KB), one script (~5KB), Jost font only |
| Portability | Deploys anywhere (existing host, Netlify, S3…) without tooling |
| SEO | Server-rendered semantic HTML, stable URLs |
| Longevity | No dependency churn for a small business site |

## 2. Information Architecture

- **New dedicated About page** — the old nav's "About Us" dumped users onto a subsidiary page (audit defect #30).
- **New dedicated Projects page** — key proof (₹22,494 Cr PNC engagement etc.) was buried mid-homepage (defect #31).
- **Products restored to full visibility** — Cement, Iron & Steel, Paints existed but were hidden at every breakpoint (defect #19). All 8 now public using their original copy.
- **Services de-Lorem'd** — the 12 service titles are real; descriptions were placeholders. New site presents titles + audience grouping with one-line framing derived strictly from existing homepage/process copy. Nothing invented (see CONTENT_REVIEW §G).
- **Team page cleaned** — demo counters ("3200 Project Complated") and demo blog carousel removed; replaced by leadership portraits + real group stats.
- Nav simplified to: About · Group Companies ▾ · Solutions ▾ (Products/Services/Projects) · Join Us ▾ (Associate/Careers) · Team · Get in Touch CTA.

## 3. Visual System

- **Palette:** extracted, not invented — navy `#14213D`, deep blue `#002155`, orange `#FF631B`, amber `#FCA311`, slate `#565969`, surface `#F5F5F5`. Amber is promoted to eyebrow/marker duty; orange stays reserved for CTAs so buttons keep their meaning. Navy is used for *bands* (hero, stats, projects, footer) alternating with white/surface sections — never two giant same-color blocks adjacent.
- **Typography:** Jost preserved (the site's actual rendered font). Reduced from six loaded families to one, weights 400/500/600. Fluid type scale with strong hierarchy replaces the old line-height-2.0 wall-of-text.
- **Graphic language:** fine grid overlays, thin connector lines, dotted route motifs, data-point ticks — infrastructure-inspired restraint per brief §13. No neon, no glassmorphism, no 3D.
- **Logo:** untouched files. White wordmark over dark heroes/footer, near-black version on solid header after scroll.

## 4. Homepage Storytelling

Old pattern (heading + paragraph + random image) replaced with eyebrow → statement → support → metric → visual → CTA:

1. Hero — brand message rebuilt editorially: badge, H1 "Reshaping Infrastructure Through Experience & Technology.", lede, dual CTA, framed photo, floating "25+ years" chip
2. Stats band — 250+/50+/1000+/2000+ with count-up on viewport entry
3. Ecosystem — Manufacturers→SGRG→Contractors diagram with animated connectors + the three exact role blurbs (Contractors/Manufacturers/Transporters)
4. Group companies — 5 editorial cards with sector tags and imagery
5. Products preview — 8-card grid
6. Projects — featured PNC card + stacked rows (values verbatim)
7. Partners — refined grid, grayscale→color on hover (no aggressive marquee)
8. Team — 3 portrait cards, hover reveals role detail
9. Testimonials — large-quote slider, auto-advances 7s, pauses on hover, dots
10. CTA band + full footer

## 5. Motion

IntersectionObserver reveals (fade+24px rise, 80ms stagger), count-up stats (1.4s ease-out, once), testimonial crossfade, card lift/zoom hovers, sticky-header transition. Everything disabled under `prefers-reduced-motion`. No autoplaying sliders in the hero (old Revolution Slider removed entirely).

## 6. Accessibility

Skip link, single H1 per page (verified programmatically), landmark elements, labelled forms with visible labels (replacing placeholder-only fields), focus-visible rings, alt text on all meaningful images, decorative SVGs `aria-hidden`, keyboard-operable menu (Esc closes), testimonial dots as buttons with aria-selected, contrast-checked palette (see BRAND_SYSTEM §1).

## 7. Performance

- 1 Google-Fonts family (was 6), `display=swap`, preconnect
- No jQuery / Slider Revolution / owl.carousel / isotope / animate.css / three icon fonts (was ~30 scripts) — all icons are inline SVG
- Native lazy-loading on below-fold images, explicit dimensions to prevent CLS, `fetchpriority=high` on hero image
- Single CSS file, single deferred JS file

## 8. SEO

Unique title/description/canonical per page; OG metadata; Organization JSON-LD (fixes `"My Blog"` schema bug); Person ItemList JSON-LD on team page; sitemap.xml + robots.txt; heading hierarchy fixed; image alt text humanized. Old WordPress slugs should be 301-redirected (map below).

### Redirect map (server config)
```
/                                          → /            (home)
/sgrg-infra-solutions/                     → /about.html
/rajendra-company-construction-materials-supplier-in-india/ → /rajendra-company.html
/sgrg-infra-solutions-pvt-ltd/             → /sgrg-infra-solutions.html
/tata-authorized-service-station-largest-tata-service-station-in-up/ → /sgrg-automobiles.html
/sgrg-services-pvt-ltd/                    → /sgrg-services.html
/sgrg-technologies-pvt-ltd/                → /sgrg-technologies.html
/sgrg-infra-solutions-2/                   → /products.html
/sgrg-infra-solutions-3/                   → /services.html
/be-our-associates/                        → /be-our-associates.html
/careers/                                  → /careers.html
/contact-us/                               → /contact-us.html
/our-team/                                 → /our-team.html
/team/*                                    → /our-team.html
(all remaining WP demo routes)             → /  (or 410)
```

## 9. Forms

Front-end validation + graceful mailto handoff (`enquiry@sgrg.in` general/associates/contact, `hr@sgrg.in` careers) matching the live site's published addresses. When a backend endpoint becomes available, swap the handler in `assets/js/main.js` (`data-sgrg-form` blocks) — markup unchanged.

## 10. What Was Deliberately NOT Done

- Logo redesign, recolor or recreation — locked asset
- Team photo edits/AI enhancement — locked assets
- New statistics, testimonials, bios, awards, clients — nothing invented; open questions logged in CONTENT_REVIEW.md
- Stock photography substitutions — original SGRG imagery only
- Fake social links — only the real LinkedIn profile is linked

## 11. Verification Performed

- All internal links/assets resolve (scripted check, 14 pages)
- Exactly one H1 per page (scripted)
- Playwright sweep at 1440px & 390px: zero console errors, zero horizontal overflow (one mobile overflow found on projects page and fixed)
- Full-page screenshots of every new page captured to `/reference/new-site/` alongside originals in `/reference/current-site/`

## 12. Deliverable Map

```
/index.html … our-team.html   14 redesigned pages
/assets/css/main.css          design system + components
/assets/js/main.js            interactions
/assets/img/                  62 original SGRG assets (untouched)
/docs/                        audit, brand system, content review, design decisions
/reference/current-site/      20 pre-redesign screenshots (1440px + 390px)
/reference/new-site/          28 post-redesign verification screenshots
/reference/assets/            extracted asset library
/backup/original/             crawl + assets + screenshots backup
/sitemap.xml, /robots.txt     SEO infrastructure
```
