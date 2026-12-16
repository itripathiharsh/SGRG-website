import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { Linkedin, Instagram, ArrowUpRight } from "lucide-react";

/* ─── Link groups, grouped by meaning rather than dumped in one list ─── */
const linkGroups = [
  {
    heading: "Explore",
    span: "lg:col-span-2",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Products", href: "/products" },
      { label: "Projects", href: "/projects" },
      { label: "Leadership", href: "/team" },
      { label: "Be Our Associate", href: "/associates" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Services",
    span: "lg:col-span-3",
    links: [{ label: "All Services", href: "/services" }, ...siteConfig.services],
  },
  {
    heading: "Group Companies",
    span: "lg:col-span-3",
    links: siteConfig.companies,
  },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="group inline-flex items-center gap-1.5 text-[14px] leading-none text-white/50 hover:text-[var(--color-brand-amber)] transition-colors duration-200"
      >
        {label}
        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
      </Link>
    </li>
  );
}

function GroupHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/35 mb-5">
      {children}
    </h4>
  );
}

export function Footer() {
  return (
    <footer className="bg-[var(--color-ink-900)] text-white/70 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-brand-orange)]/40 to-transparent" />
      <div className="absolute -top-40 left-1/3 w-[620px] h-[620px] rounded-full bg-[var(--color-brand-orange)]/[0.035] blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />

      <div className="container relative z-10">
        {/* ── Zone 1: brand + navigation ── */}
        <div className="pt-20 md:pt-24 pb-14">
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-4 lg:pr-8">
              <Image
                src="/images/logo-sgrg-full.png"
                alt="SGRG Group"
                width={140}
                height={40}
                className="h-9 w-auto mb-6"
              />
              <p className="text-[14px] leading-relaxed text-white/45 max-w-sm">
                Over 25 years of excellence in construction materials,
                infrastructure logistics, brand distribution, workforce
                solutions, and technology — powering India&apos;s growth.
              </p>
              <p className="mt-5 text-[13px] text-white/30">
                Established 1997 · Five companies · Kanpur &amp; Lucknow
              </p>

              <ul className="mt-5 space-y-1.5 text-[14px] text-white/60">
                {[
                  [siteConfig.contact.phone, `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`],
                  [siteConfig.contact.phoneServices, `tel:${siteConfig.contact.phoneServices.replace(/\s/g, "")}`],
                  [siteConfig.contact.emailGeneral, `mailto:${siteConfig.contact.emailGeneral}`],
                  [siteConfig.contact.emailServices, `mailto:${siteConfig.contact.emailServices}`],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-[var(--color-brand-amber)] transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3 mt-7">
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[var(--color-brand-amber)] hover:border-[var(--color-brand-amber)]/40 hover:bg-white/[0.04] transition-all duration-300"
                  aria-label="SGRG Group on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#E4405F] hover:border-[#E4405F]/40 hover:bg-white/[0.04] transition-all duration-300"
                  aria-label="SGRG Group on Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Link groups — three equal columns on one baseline */}
            {linkGroups.map((group) => (
              <nav
                key={group.heading}
                className={group.span}
                aria-label={group.heading}
              >
                <GroupHeading>{group.heading}</GroupHeading>
                <ul className="space-y-3.5">
                  {group.links.map((link) => (
                    <FooterLink key={link.href} {...link} />
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      {/* ── Zone 2: bottom bar ── */}
      <div className="border-t border-white/[0.07] relative z-10">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-white/30 order-2 sm:order-1">
            © {new Date().getFullYear()} SGRG Group. All rights reserved.
          </p>
          <nav
            className="flex items-center gap-5 order-1 sm:order-2"
            aria-label="Legal"
          >
            <Link
              href="/privacy-policy"
              className="text-[13px] text-white/35 hover:text-white/70 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="w-px h-3 bg-white/10" />
            <Link
              href="/terms-of-use"
              className="text-[13px] text-white/35 hover:text-white/70 transition-colors"
            >
              Terms of Use
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
