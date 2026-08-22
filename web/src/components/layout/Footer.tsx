import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { MapPin, Phone, Mail, Linkedin, Instagram, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--color-ink-900)] text-white/70 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[var(--color-brand-orange)]/[0.03] blur-[120px] pointer-events-none" />

      {/* Main Footer */}
      <div className="container section-pad pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/images/logo-sgrg-full.png"
              alt="SGRG Group"
              width={140}
              height={40}
              className="h-9 w-auto mb-6"
            />
            <p className="text-[14px] leading-relaxed text-white/50 max-w-xs">
              Over 25 years of excellence in construction materials, infrastructure
              logistics, and technology-driven solutions powering India&apos;s growth.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={siteConfig.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[var(--color-brand-amber)] hover:border-[var(--color-brand-amber)]/30 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#E4405F] hover:border-[#E4405F]/40 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium text-[15px] mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Products", href: "/products" },
                { label: "Services", href: "/services" },
                { label: "Projects", href: "/projects" },
                { label: "Our Team", href: "/team" },
                { label: "Be Our Associate", href: "/associates" },
                { label: "Careers", href: "/careers" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-white/50 hover:text-[var(--color-brand-amber)] transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Group Companies */}
          <div>
            <h4 className="text-white font-medium text-[15px] mb-5">Group Companies</h4>
            <ul className="space-y-3">
              {[
                { label: "Rajendra & Company", href: "/companies/rajendra-company" },
                { label: "SGRG Infra Solutions", href: "/companies/sgrg-infra-solutions" },
                { label: "SGRG Automobiles", href: "/companies/sgrg-automobiles" },
                { label: "SGRG Services", href: "/companies/sgrg-services" },
                { label: "SGRG Technologies", href: "/companies/sgrg-technologies" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-white/50 hover:text-[var(--color-brand-amber)] transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-medium text-[15px] mb-5">Contact</h4>
            <ul className="space-y-4">
              {siteConfig.offices.map((office) => (
                <li key={office.city} className="flex gap-3">
                  <MapPin className="w-4 h-4 text-[var(--color-brand-amber)] flex-shrink-0 mt-1" />
                  <div>
                    <span className="text-white/80 text-[13px] font-medium block">
                      {office.label}
                    </span>
                    <span className="text-[13px] text-white/40 leading-relaxed">
                      {office.address}
                    </span>
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--color-brand-amber)] flex-shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-[14px] text-white/50 hover:text-white transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[var(--color-brand-amber)] flex-shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.emailGeneral}`}
                  className="text-[14px] text-white/50 hover:text-white transition-colors"
                >
                  {siteConfig.contact.emailGeneral}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-white/30">
            © {new Date().getFullYear()} SGRG Group. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="text-[13px] text-white/30 hover:text-white/60 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className="text-[13px] text-white/30 hover:text-white/60 transition-colors"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
