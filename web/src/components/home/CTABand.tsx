"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export function CTABand() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-orange)] to-[#E0520F]" />
      <div className="absolute inset-0 grid-overlay opacity-30" />

      <div className="container relative z-10 text-center">
        <Reveal>
          <span className="text-eyebrow text-white/70 block mb-4">
            Ready to Build Together?
          </span>
          <h2 className="text-display-lg text-white mb-6 max-w-2xl mx-auto">
            Let&apos;s Power Your Next Infrastructure Project
          </h2>
          <p className="text-body-lg text-white/70 max-w-xl mx-auto mb-10">
            From material sourcing to fleet logistics — tell us about your project and
            we&apos;ll craft a solution that delivers on time, every time.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="btn bg-white text-[var(--color-brand-navy)] hover:bg-white/90 hover:shadow-xl hover:shadow-black/10 font-semibold"
            >
              Start a Conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="btn btn-light"
            >
              <Phone className="w-4 h-4" />
              {siteConfig.contact.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
