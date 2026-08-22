# SGRG Website Audit — sgrg.in (pre-redesign)

**Audit date:** August 2026
**Method:** Full crawl of sgrg.in (HTML saved to `/crawl/`, mirrored in `/backup/original/crawl/`), full-page screenshots at 1440px and 390px (`/reference/current-site/`), CSS extraction from theme + Elementor stylesheets, pixel sampling of brand assets.

---

## 1. Platform & Technical Stack

| Layer | Finding |
|---|---|
| CMS | WordPress 6.9.7 |
| Page builder | Elementor 3.6.6 + Elementor Pro 3.2.1 (2022-era versions) |
| Theme | "Architeck" by PeacefulThemes — an **architecture/interior-design demo theme**, never fully rebranded |
| Slider | Slider Revolution 6.2.23 |
| Shop | WooCommerce 6.5.2 active but unused (empty cart shows `£0.00` — GBP on an Indian site) |
| SEO | All in One SEO 4.2.1.1 |
| Forms | Elementor form widget (all forms internally named "New Form") |
| Analytics | MonsterInsights installed but unconfigured ("No tracking code set") |

## 2. Site Map (discovered via sitemaps + crawl)

### Real business pages
| Page | Current URL | Notes |
|---|---|---|
| Home | `/` | Slider Revolution hero, 8 sections |
| About Us (nav) | `/sgrg-infra-solutions/` | **Points to the Infra Solutions company page — no dedicated About page exists** |
| Rajendra & Company | `/rajendra-company-construction-materials-supplier-in-india/` | Flagship trading firm; projects, partners, testimonials |
| SGRG Infra Solutions Pvt. Ltd. | `/sgrg-infra-solutions-pvt-ltd/` | Overview + contact form |
| SGRG Automobiles Pvt. Ltd. | `/tata-authorized-service-station-largest-tata-service-station-in-up/` | Legacy SEO slug; Tata Motors CV workshop (est. Feb 2025) |
| SGRG Services (OPC) Pvt. Ltd. (nav label) | `/sgrg-services-pvt-ltd/` | Page title says "SGRG Services Pvt. Ltd" — OPC mismatch |
| SGRG Technologies Pvt. Ltd. | `/sgrg-technologies-pvt-ltd/` | Sentio Mind AI platform; links to sentiomind.in |
| Products | `/sgrg-infra-solutions-2/` | 8 product blocks, 3 hidden on all devices |
| Services | `/sgrg-infra-solutions-3/` | 12 service cards, all Lorem Ipsum |
| Be Our Associates | `/be-our-associates/` | Partner enquiry form |
| Careers | `/careers/` | CV upload form |
| Contact Us | `/contact-us/` | Addresses, form, Google Maps embed |
| Our Team | `/our-team/` | Demo counters + demo blog carousel |
| Team members | `/team/rajendra-gupta/`, `/team/shubham-gupta/`, `/team/subodh-gupta/` | Photo only — zero biography content |

### Leftover theme-demo pages (indexed, not linked in nav)
`/home/`, `/landing/`, `/metro-showcase/`, `/shop/`, `/cart/`, `/checkout/`, `/my-account/`, 6 shop-grid pages, 12+ portfolio demo pages (`whitney-architecture`, `benoit-architecture`, `catalyst-architects`, …), 10 demo blog posts ("Hello world!", "Visualizing Architecture", …), 5 demo testimonials, `/pricing-plans/`, `/faq/`, `/get-in-touch/`, `/our-clients/`, etc.

## 3. Navigation Structure (current)

```
Home → /
About Us → /sgrg-infra-solutions/
Group Companies (#)
  ├─ Rajendra & Company
  ├─ SGRG Infra Solutions Pvt. Ltd.
  ├─ SGRG Automobiles Pvt. Ltd.
  ├─ SGRG Services (OPC) Pvt. Ltd.
  └─ SGRG Technologies Pvt. Ltd.
Solutions (#)
  ├─ Products → /sgrg-infra-solutions-2/
  └─ Services → /sgrg-infra-solutions-3/
Join us (#)
  ├─ Be our associate → /be-our-associates/
  └─ Careers → /careers/
Contact Us → /contact-us/
[search] [cart £0.00] [Get Quote → #]
```

Defects: dropdown parents link to `#`; "Get Quote" links to `#`; footer "About Us" and "SGRG Infra Solutions Pvt. Ltd." point to the same URL; footer logo links to the plugin vendor's site (wpmet.com).

## 4. Page-by-Page Section Inventory

### Home
1. Revolution Slider (2 slides): "Building Upon Trust." / "Reshaping the world's largest industry with technology and experience." · "Reshaping the future." / "Bringing together creation experience and technology." Backgrounds: `slider1-.jpg`, `slider2-.jpg`
2. Intro strip: H2 "Over two decades of industry experience" + mediation description + 4 stat bullets + photo `1st-photo.png`
3. Ecosystem cards: Contractors (01), Manufacturers (03), Transporters (02) — numbers render out of order
4. Key Projects grid: 8 client cards with Cr values; filter buttons are leftover demo taxonomy (Commercial/Designer/"Exteririon"/Furniture/Interior); every card links to a demo portfolio post
5. Partners carousel: 12 logos (Usha, VU, Philips, OPPO, Zebronics, Ajay, APCO, KEC, PNC Infratech, Surya, Vishal, Vridhhi)
6. Team: 3 members (photos only)
7. Contact CTA: form + image hotlinked over plain HTTP from the theme demo domain
8. Testimonials: 5 quotes attributed by initials only, empty avatars

### Company pages (Infra Solutions, Automobiles, Services, Technologies)
Identical template: breadcrumb H1 → duplicate content H1 → "Company overview" prose → photos → contact form. Technologies page additionally carries the Sentio Mind banner + outbound link.

### Rajendra & Company
Company overview (duplicated twice, one copy hidden), stat counters (250+/50+/1000+/2000+), "Our Special Projects" (same 8 project cards), full-width banner `rajendra11.jpg`, partner carousel, testimonials.

### Products page
Hero "Our Products" + 8 alternating product rows. **Cement, Iron & Steel, Paints are hidden at every breakpoint** (dead HTML). Product images `1-1.png`–`8-1.png`.

### Services page
"How SGRG Works" 3-step process + three audience sections (Manufacturers 3 cards, Constructors 6 cards, Transporters 6 cards). **All 12 card descriptions are Lorem Ipsum.** Dead buttons everywhere.

### Our Team
Demo counters (3200 "Project Complated", 5000 "Work Employed", 2500 "Happy Customers", 2800 "Painting Services") + demo blog carousel of 10 architecture-theme posts.

## 5. Content Inventory (verified facts to preserve)

- Positioning: "India's largest upcoming Infra tech company… reshaping the way construction, logistics and real estate companies procure material… Backed by an industry experience of over 25 years."
- Hero message: "Reshaping the world's largest industry with technology and experience."
- Stats: 250+ recurring clients · 50+ vendors · 1000+ trucks affiliated · 2000+ projects completed · fleet base of 500+ Trucks/Tippers
- Ecosystem roles: Contractors / Manufacturers / Transporters with their exact blurbs
- Projects (client — value — duration): PNC INFRATECH 22494 Cr | 3 Years · AJAY BUILDERS 51.4 Cr | 5 Years · APCO INFRATECH PVT LTD 1268.60 Cr | 3 Years · KEC INTERNATIONAL LTD. 317 Cr | 2.5 Years · VISHAL INFRASTRUCTURE LTD. 2000 Cr | 3 Years · DPS CONTRACTORS PVT LTD. 1300 Cr | 1 Year · SURYA CONSTRUCTION COMPANY 270.56 Cr | 1.6 Years · MAHAKALESHWAR CONSTRUCTION 1530 Cr | 2 Years
- Products: Stone Aggregates, Coarse Sand, Cement, Bitumen, Fly Ash, Coal, Iron & Steel, Paints (+ full descriptions, incl. cement brands Ultratech/Ambuja/Prism/JK, coal = Thermal Coal & Pet Coke)
- Services matrix: Manufacturers (Demand Generation & Business Expansion, Distribution & Logistics Management, Product Marketing); Constructors (Real-Time Demand Aggregation, Vendor Management, Distribution & Logistics Management, Industrial-grade Quality Control, Inventory & Data Management, Higher Capacity Utilization of Idle Machinery); Transporters (Real-Time Demand Aggregation, Higher Capacity Utilization of Idle Machinery, Route Management, Driver Training Sessions, Driver Management & Recruiting, Health Camps for Drivers)
- Team: Rajendra Gupta (Chairman), Shubham Gupta (MD & CEO), Subodh Gupta (Associate Director)
- Testimonials: 5 quotes (CJ, AS, NJ, KK, RS) — preserved verbatim
- Company facts: Infra Solutions (transportation/supply chain, stone aggregates & fly ash movement); Automobiles (est. Feb 2025, one of the largest Tata Motors CV workshops in North India); Services (distribution of OPPO, VU, Zebronics, Philips, Usha across UP & Uttarakhand); Technologies (Sentio Mind behavioural-AI platform, sentiomind.in)
- Contact: Head Office 128/1111 Y-Block Kidwai Nagar Kanpur UP 208011 · Corporate Office 903–904 Shalimar Iridium Vibhuti Khand Gomti Nagar Lucknow UP 226010 · +91 9151012873 · hr@sgrg.in / enquiry@sgrg.in · LinkedIn /company/sgrg-group

## 6. Visual System (as found)

| Token | Value | Source |
|---|---|---|
| Primary orange | `#ff631b` | theme var `--primary-color` |
| Deep blue | `#002155` | theme var `--dark-color` |
| Dark navy (sections/footer) | `#14213d` | Elementor section backgrounds |
| Amber accent | `#fca311` / `#f38f00` | Elementor accents |
| Body text | `#565969` | theme var `--secondary-color` |
| Footer muted text | `#5e6d7e` | footer CSS |
| Light surface | `#f5f5f5` / `#f6f6f6` | theme var `--grey-color` |
| Gold variants | `#c2b32d` / `#f3ce00` | footer accents |
| Title font | Jost (all weights 100–900) | theme var `--title-fonts` |
| Body font | Jost | theme var `--body-fonts` |
| Other loaded fonts | Open Sans, Yantramanav, Poppins 600, Lato, Roboto, Roboto Slab | Google Fonts requests (bloat) |
| Body line-height | 2.0 (very loose) | theme body rule |
| Buttons | solid orange, square corners, uppercase-ish labels | `.pt-button` |
| Cards | boxed, thin `#eeeeee` borders, minimal radius | theme |
| Logo | monochrome wordmark, white version (header/footer) + near-black `#212121` version; favicon black square | asset pixel sampling |
| Animations | animate.css fadeInUp classes, owl carousels, Revolution slider | enqueue list |

## 7. Defect Register

### Broken / technical
1. Schema.org Organization name is `"My Blog"` (WordPress default).
2. `og:site_name` = "SGRG Group - SGRG Group".
3. Contact-section image hotlinked over **plain HTTP from the theme demo domain** (mixed content, external dependency).
4. Decorative arrow PNGs hotlinked from `architeck.peacefulqode.com` over HTTP.
5. Testimonial avatars have empty `src=""`.
6. Team member names are `<a>` elements with no `href`.
7. Social icons (Facebook/Twitter/Instagram) point to `#`; Instagram icon has malformed `class="2"`.
8. Two H1 headings per page; breadcrumb H1 force-hidden by CSS while still carrying a background image.
9. Duplicate favicon declarations (two complete sets).
10. WooCommerce cart with GBP currency on every page.
11. Empty top-bar social/contact lists shipped on all pages.
12. countTo/isotope/circle-progress scripts enqueued but unused.
13. Six Google-Fonts families requested when the site renders almost entirely in Jost.

### Content defects
14. "Stone **Agrregates**" typo in H2, body copy ×2, and SEO meta/OG/schema.
15. "Project **Complated**" counter label (Our Team page + its meta description).
16. "**Exteririon**" filter label; "KEC **Internation** Ltd"; "OUR HAPPY  CLIENTS" double space; " Happy To Help" leading space; "Our  Services" double space; "Sentio  Mind" double space.
17. Missing spaces after punctuation throughout Services/Automobiles copy ("Group,focused", "region.With", "industry.Built", "owners.With").
18. All 12 service-card descriptions are Lorem Ipsum.
19. Cement, Iron & Steel, Paints products hidden on all devices (content exists but is unreachable).
20. Project metadata formatting inconsistent: `22494 Cr` vs `51.4 Cr.` vs `2.5 yrs.` vs `1.6 year`.
21. Experience claim inconsistent: "two decades" (home intro) vs "25 years" (footer, products, Rajendra page).
22. Nav says "SGRG Services (OPC) Pvt. Ltd."; page title says "SGRG Services Pvt. Ltd"; slug has neither.
23. Address format drift between contact page and footer ("1111 Y block" vs "128/1111, Y–Block").
24. Email inconsistency: `enquiry@sgrg.in` (contact page) vs `hr@sgrg.in` (footer everywhere).
25. Copyright frozen at 2022 while assets are dated 2026.
26. Demo counters on Our Team page contradict real stats (3200/5000/2500/2800 vs 250/50/1000/2000).
27. Demo blog posts, demo testimonials ("Emily Blunts"), demo team members in meta (Naidan Smith, Robert Anderson…) present in indexable output.
28. File literally named `5th-photo-yet-to-be-taken-scaled.png` used as a live banner.
29. Logo alt text is "architeck"; portfolio images alt "architek-portfolio".

### UX problems
30. No dedicated About page; "About Us" dumps users on a subsidiary page.
31. No dedicated Projects page; key proof (₹22,494 Cr PNC engagement) buried mid-homepage.
32. Hero slider autoplays with generic slogans; primary message not actionable.
33. Testimonials anonymous initials with no roles — low credibility presentation.
34. Team profiles have zero biographical content.
35. Forms lack visible labels (placeholder-only), inconsistent required fields (Name optional on Contact, required elsewhere).
36. Dense line-height 2.0 body text; weak hierarchy; decorative watermark headings duplicate content for screen readers.
37. No mobile menu polish (theme default slide-out); cart/search clutter mobile header.

## 8. Responsive Behavior (observed)

- Bootstrap 4 grid + Elementor breakpoints; sections stack single-column on mobile.
- Hidden sections use `elementor-hidden-*` classes (this is how 3 products disappeared).
- Full-page screenshots at 1440px and 390px captured in `/reference/current-site/` show long single-column stacks, oversized slider text wrapping poorly at 390px, and tables/cards without horizontal-scroll handling.

## 9. Accessibility (as found)

- No skip-link text (empty anchor), placeholder-only form labels, empty alt attributes on meaningful images, raw-filename alt text on logos, heading order violations (multiple H1s, H5-as-section-title pattern), color contrast untested, carousels without pause controls, no focus styling beyond browser defaults.

## 10. Performance Observations

- Render-blocking: 20+ stylesheets, jQuery + 30 scripts including Revolution Slider, owl.carousel, isotope, animate.css, two icon fonts (Font Awesome + Ionicons + Line Awesome), Instagram Feed CSS/JS with no Instagram content.
- Unoptimized images: 2560px PNG used as a banner; multiple multi-MB JPEGs; no lazy-loading attributes observed; no WebP except one partner logo.
- Google Fonts loaded 6 families with full weight ranges.

## 11. What Must Be Preserved (locked)

1. SGRG logo (white + dark wordmark files as-is).
2. Team photographs: Rajendra-Gupta.jpg, Shubham-Gupta.jpg, Subodh-Gupta-copy.jpg.
3. Partner/client logo artwork (12 assets).
4. Brand palette: navy `#14213d`/`#002155`, orange `#ff631b`, amber `#fca311`, slate `#565969`.
5. Typography personality: Jost.
6. All verified business facts, stats, project values, product/service names, testimonials, addresses, phone, emails.
