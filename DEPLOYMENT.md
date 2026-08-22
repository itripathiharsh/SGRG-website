# SGRG Group Website — Deployment Guide

> **Live domain:** sgrg.in
> **Framework:** Next.js 15 (App Router) — configured for **static export**
> **Hosting mode:** cPanel / Shared Hosting (no Node.js required)

---

## What This Repository Contains

```
SGRG-website/
├── web/                        <- The actual website (Next.js app)
│   ├── src/
│   │   ├── app/                <- All pages (home, about, contact, team, etc.)
│   │   ├── components/         <- Reusable UI components
│   │   ├── data/               <- Static data (companies, projects, team, etc.)
│   │   └── lib/                <- Utility functions
│   ├── public/
│   │   └── images/             <- All photos, logos, partner images
│   ├── next.config.ts          <- Next.js config (static export enabled)
│   ├── package.json            <- Dependencies
│   └── out/                    <- Generated after build — this is what gets uploaded
│
├── docs/                       <- Architecture and design decision documents
├── backup/                     <- Original legacy site (reference only)
├── crawl/                      <- HTML crawls of old site (reference only)
├── reference/                  <- Design screenshots
├── README.md                   <- Project overview
└── DEPLOYMENT.md               <- This file
```

### Pages Included

| Route | Page |
|-------|------|
| `/` | Homepage (Hero, Stats, Ecosystem, Map, Projects, Partners, Testimonials, Team, CTA) |
| `/about` | About SGRG Group |
| `/companies/rajendra-company` | Rajendra & Company |
| `/companies/sgrg-infra-solutions` | SGRG Infra Solutions |
| `/companies/sgrg-automobiles` | SGRG Automobiles |
| `/companies/sgrg-services` | SGRG Services |
| `/companies/sgrg-technologies` | SGRG Technologies |
| `/products` | Products / Materials Catalogue |
| `/services` | Services |
| `/projects` | Key Projects Gallery |
| `/team` | Leadership Team |
| `/careers` | Careers |
| `/associates` | Be Our Associate |
| `/contact` | Contact Us |

---

## How to Build (One-Time Setup)

You need **Node.js 18+** installed on **any machine** (your laptop or dev PC — not the live server).

```bash
# 1. Clone the repository
git clone https://github.com/itripathiharsh/SGRG-website.git
cd SGRG-website/web

# 2. Install dependencies
npm install

# 3. Build the static site
npm run build
```

After the build, a folder called **`web/out/`** is generated.
This is the **complete website** — plain HTML, CSS, JS, and images.
**This is the only folder you need to upload to the server.**

---

## Deploying to sgrg.in (cPanel / Shared Hosting)

### Method 1 — cPanel File Manager (Simplest)

1. Build locally and locate the `web/out/` folder
2. Log in to **cPanel** and open **File Manager**
3. Navigate to `public_html/`
4. Delete any existing files in `public_html/`
5. Upload **all contents** of `web/out/` into `public_html/`
   - Upload the **contents** of `out/`, not the `out/` folder itself
6. Visit sgrg.in — done

### Method 2 — FTP Upload (Recommended for large uploads)

1. Build locally and locate the `web/out/` folder
2. Connect via FTP client (FileZilla or WinSCP) using cPanel FTP credentials
3. Upload all contents of `out/` to `public_html/` on the server
4. Done

### Method 3 — ZIP Upload (Fastest for slow connections)

1. Build locally and zip the contents of `web/out/` into `site.zip`
2. Log in to cPanel and open File Manager
3. Navigate to `public_html/` and upload `site.zip`
4. Extract the ZIP — done

---

## SSL / HTTPS

cPanel supports free SSL via Let's Encrypt:

- Go to cPanel > **SSL/TLS** > **Let's Encrypt SSL**
- Issue a certificate for `sgrg.in` and `www.sgrg.in`
- Enable **Force HTTPS Redirect** in `.htaccess` or cPanel settings

---

## Updating the Site

Every time code changes, repeat the following:

```bash
# Pull latest changes from GitHub
git pull origin main

cd web

# Rebuild
npm run build

# Re-upload the out/ folder contents to public_html/
```

There is no auto-deploy on cPanel. Every update requires a manual rebuild and re-upload.

> **Tip:** If automatic deploys are needed in the future, set up a GitHub Actions workflow to build and FTP-upload on every push to main.

---

## Known Limitations vs Vercel / Node.js Hosting

These are the differences between this static cPanel deployment and a full Vercel/Node.js deployment.

### 1. Image Optimisation — Slightly Reduced

- **On Vercel:** Images are auto-converted to WebP, resized on demand, and served from a CDN.
- **On cPanel:** Images are served as original files (JPG/PNG). Still lazy-loaded and correctly sized, but not auto-compressed.
- **Impact:** Pages may load slightly slower on mobile with large images.
- **Fix:** Manually compress images using [Squoosh](https://squoosh.app) or [TinyPNG](https://tinypng.com) before running the build.

### 2. No Global CDN / Edge Network

- **On Vercel:** Content is delivered from 100+ edge locations worldwide.
- **On cPanel:** Content comes from a single server (typically in India or Singapore for Indian hosts).
- **Impact:** Minimal for sgrg.in primary audience (India-based). International visitors may notice slightly higher load times.

### 3. Contact Form Has No Backend

- **Current status:** The contact form UI is built but not connected to any email service. Static hosting cannot process form submissions server-side.
- **Fix options (all free):**
  - [Formspree](https://formspree.io) — paste your endpoint URL into the form action
  - [Web3Forms](https://web3forms.com) — free, works with static sites
  - [EmailJS](https://emailjs.com) — send emails directly from JavaScript

### 4. No Automatic Redeployment

- **On Vercel:** Pushing to GitHub auto-deploys the site in under 60 seconds.
- **On cPanel:** Every code update requires a manual rebuild and re-upload.
- **Fix:** A GitHub Actions CI/CD pipeline can automate the FTP upload step if needed.

### 5. No Server-Side Features

- There are no API routes or server actions in this codebase — built intentionally clean for static export.
- All data (companies, projects, team, testimonials) is baked in at build time.
- **Impact:** None for the current site. If dynamic data is needed in future (e.g. a CMS), a Node.js host or headless CMS would be required.

### 6. Lighthouse / Page Speed Scores

- **On Vercel:** Lighthouse scores typically 95–100 (edge CDN + automatic image optimisation).
- **On cPanel:** Lighthouse scores typically 80–92 depending on host speed and image file sizes.
- Still excellent — just not peak Vercel performance.

---

## Go-Live Checklist

- [ ] Run `npm install && npm run build` inside the `web/` folder
- [ ] Upload contents of `web/out/` to `public_html/` on the server
- [ ] Enable SSL / HTTPS via Let's Encrypt in cPanel
- [ ] Test all pages: `/`, `/about`, `/companies/rajendra-company`, `/contact`, `/team`
- [ ] Test navigation on mobile
- [ ] (Optional) Connect contact form to Formspree or Web3Forms
- [ ] (Optional) Compress large images with TinyPNG before next build

---

## Repository

[github.com/itripathiharsh/SGRG-website](https://github.com/itripathiharsh/SGRG-website)
