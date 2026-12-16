"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Truck, Cpu, Wrench, Package, Shield } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function BentoEcosystem() {
  return (
    <section className="section-pad bg-mesh-light relative overflow-hidden">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Conglomerate Architecture"
            title="Five Specialized Verticals. One Unified Ecosystem."
            description="From quarry extraction and heavy tipper logistics to Tata Motors CV maintenance, consumer distribution, workforce solutions, and AI behavioural intelligence."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6">
          {/* 1. Rajendra & Company - Large Featured Card (Span 7) */}
          <div className="md:col-span-12 lg:col-span-7">
            <Reveal>
              <Link
                href="/companies/rajendra-company"
                className="group relative block rounded-3xl overflow-hidden bg-[var(--color-brand-navy)] text-white p-8 md:p-10 border border-white/10 h-full transition-all duration-500 hover:shadow-2xl hover:shadow-[var(--color-brand-navy)]/30 hover:-translate-y-1"
              >
                {/* Background image & gradient */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src="/images/rajendra-banner.jpg"
                    alt="Rajendra & Company"
                    fill
                    className="object-cover opacity-25 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink-900)] via-[var(--color-brand-navy)]/80 to-transparent" />
                </div>

                <div className="relative z-10 flex flex-col justify-between h-full min-h-[340px]">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-brand-amber)]/20 border border-[var(--color-brand-amber)]/30 text-[var(--color-brand-amber)] text-[12px] font-semibold uppercase tracking-wider">
                        <Truck className="w-3.5 h-3.5" /> Founding Entity • Est. 1997
                      </span>
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[var(--color-brand-orange)] transition-colors duration-300">
                        <ArrowUpRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <h3 className="text-h3 text-white font-bold mb-2">
                      Rajendra & Company
                    </h3>
                    <p className="text-white/70 text-[15px] max-w-lg mb-6 leading-relaxed">
                      Construction materials trading & supply with an owned fleet of 500+ trucks and tippers powering national highway and mega-contractor infrastructure.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/10">
                    <div className="bg-white/5 rounded-xl p-3 backdrop-blur-xs">
                      <div className="text-[12px] text-white/50 font-medium">Fleet Size</div>
                      <div className="text-[16px] font-bold text-[var(--color-brand-amber)]">500+ Units</div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 backdrop-blur-xs">
                      <div className="text-[12px] text-white/50 font-medium">Experience</div>
                      <div className="text-[16px] font-bold text-white">25+ Years</div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 backdrop-blur-xs">
                      <div className="text-[12px] text-white/50 font-medium">Product Lines</div>
                      <div className="text-[16px] font-bold text-white">8 Categories</div>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>

          {/* 2. SGRG Infra Solutions - Mid Card (Span 5) */}
          <div className="md:col-span-12 lg:col-span-5">
            <Reveal delay={0.1}>
              <Link
                href="/companies/sgrg-infra-solutions"
                className="group relative block rounded-3xl overflow-hidden bg-white p-8 md:p-10 border border-[var(--color-line)] h-full transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-brand-orange)]/10 text-[var(--color-brand-orange)] text-[12px] font-semibold uppercase tracking-wider">
                    <Shield className="w-3.5 h-3.5" /> 1000+ Affiliated Fleet
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[var(--color-surface)] flex items-center justify-center group-hover:bg-[var(--color-brand-orange)] group-hover:text-white transition-colors duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-h3 text-[var(--color-brand-navy)] font-bold mb-2">
                  SGRG Infra Solutions
                </h3>
                <p className="text-[var(--color-body)] text-[14px] leading-relaxed mb-6">
                  Aggregate & Fly Ash transportation at scale across Uttar Pradesh and Northern India infrastructure corridors.
                </p>

                <div className="relative h-32 rounded-2xl overflow-hidden border border-[var(--color-line)] mt-auto">
                  <Image
                    src="/images/infra-photo-1.jpg"
                    alt="SGRG Infra Logistics"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-navy)]/80 via-transparent to-transparent flex items-end p-3">
                    <span className="text-white text-[12px] font-medium">Uttar Pradesh Freight Network</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>

          {/* 3. SGRG Automobiles - Compact Card (Span 4) */}
          <div className="md:col-span-6 lg:col-span-4">
            <Reveal delay={0.15}>
              <Link
                href="/companies/sgrg-automobiles"
                className="group relative block rounded-3xl overflow-hidden bg-white p-7 border border-[var(--color-line)] h-full transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-[var(--color-brand-blue)] text-[12px] font-semibold">
                    Tata Motors Authorized
                  </span>
                  <Wrench className="w-5 h-5 text-[var(--color-brand-blue)]" />
                </div>
                <h3 className="text-h4 text-[var(--color-brand-navy)] font-bold mb-2">
                  SGRG Automobiles
                </h3>
                <p className="text-[13px] text-[var(--color-body)] mb-4">
                  Largest authorized Tata Motors commercial vehicle service workshop in Uttar Pradesh ensuring fleet uptime.
                </p>
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--color-brand-orange)] group-hover:translate-x-1 transition-transform">
                  Explore Workshop & Services →
                </div>
              </Link>
            </Reveal>
          </div>

          {/* 4. SGRG Services - Compact Card (Span 4) */}
          <div className="md:col-span-6 lg:col-span-4">
            <Reveal delay={0.2}>
              <Link
                href="/companies/sgrg-services"
                className="group relative block rounded-3xl overflow-hidden bg-white p-7 border border-[var(--color-line)] h-full transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-orange-50 text-[var(--color-brand-orange)] text-[12px] font-semibold">
                    UP & Uttarakhand
                  </span>
                  <Package className="w-5 h-5 text-[var(--color-brand-orange)]" />
                </div>
                <h3 className="text-h4 text-[var(--color-brand-navy)] font-bold mb-2">
                  SGRG Services
                </h3>
                <p className="text-[13px] text-[var(--color-body)] mb-4">
                  Two divisions — a staffing agency, and a white goods &amp;
                  mobile distribution house.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["Staffing Agency", "White Goods & Mobile"].map((division) => (
                    <span
                      key={division}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-orange-50 text-[var(--color-brand-orange)] font-semibold"
                    >
                      {division}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          </div>

          {/* 5. SGRG Technologies - Wide Card (Span 4) */}
          <div className="md:col-span-12 lg:col-span-4">
            <Reveal delay={0.25}>
              <Link
                href="/companies/sgrg-technologies"
                className="group relative block rounded-3xl overflow-hidden bg-[var(--color-ink-900)] p-7 border border-white/10 text-white h-full transition-all duration-500 hover:shadow-xl hover:shadow-[var(--color-ink-900)]/40 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-[12px] font-semibold">
                    AI Platform
                  </span>
                  <Cpu className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-h4 text-white font-bold mb-2">
                  SGRG Technologies
                </h3>
                <p className="text-[13px] text-white/60 mb-4">
                  Home of Sentio Mind — behavioural intelligence and AI-driven predictive insights across industry workflows.
                </p>
                <div className="flex items-center justify-between gap-2 mt-2">
                  <div className="relative h-11 w-32 bg-white/95 rounded-xl p-1.5 border border-white/20">
                    <Image
                      src="/images/sentio.png"
                      alt="Sentio Mind"
                      fill
                      className="object-contain p-0.5"
                    />
                  </div>
                  <span className="text-[12px] font-semibold text-cyan-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Explore Platform →
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
