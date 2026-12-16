"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, Phone, Apple, Play } from "lucide-react";
import { siteConfig } from "@/data/site";

interface CTABandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Primary button. Defaults to the contact page. */
  ctaLabel?: string;
  ctaHref?: string;
  /** Which address the phone/secondary action uses. */
  email?: string;
  /** When set, replaces the buttons with app store links. */
  appLinks?: { appStore?: string; playStore?: string };
}

export function CTABand({
  eyebrow = "Ready to Work Together?",
  title = "Five Companies. One Point of Contact.",
  description = "Materials, fleet logistics, white goods distribution, staffing or technology — tell us what you need and we will put you with the right team.",
  ctaLabel = "Start a Conversation",
  ctaHref = "/contact",
  email,
  appLinks,
}: CTABandProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-orange)] to-[#E0520F]" />
      <div className="absolute inset-0 grid-overlay opacity-30" />

      <div className="container relative z-10 text-center">
        <Reveal>
          <span className="text-eyebrow text-white/70 block mb-4">{eyebrow}</span>
          <h2 className="text-display-lg text-white mb-6 max-w-3xl mx-auto">
            {title}
          </h2>
          <p className="text-body-lg text-white/75 max-w-xl mx-auto mb-10">
            {description}
          </p>

          {appLinks ? (
            <div className="flex flex-wrap items-center justify-center gap-4">
              {appLinks.appStore && (
                <a
                  href={appLinks.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-white text-[var(--color-brand-navy)] hover:bg-white/90 hover:shadow-xl hover:shadow-black/10 font-semibold"
                >
                  <Apple className="w-[18px] h-[18px]" />
                  Download on the App Store
                </a>
              )}
              {appLinks.playStore && (
                <a
                  href={appLinks.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light"
                >
                  <Play className="w-4 h-4" />
                  Get it on Google Play
                </a>
              )}
            </div>
          ) : (
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={ctaHref}
              className="btn bg-white text-[var(--color-brand-navy)] hover:bg-white/90 hover:shadow-xl hover:shadow-black/10 font-semibold"
            >
              {ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
            {email ? (
              <a href={`mailto:${email}`} className="btn btn-light">
                {email}
              </a>
            ) : (
              <a href={`tel:${siteConfig.contact.phone}`} className="btn btn-light">
                <Phone className="w-4 h-4" />
                {siteConfig.contact.phone}
              </a>
            )}
          </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
