"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, TrendingUp, Truck, Building2, ShieldCheck } from "lucide-react";
import { ParticleCanvas } from "@/components/home/ParticleCanvas";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden grid-overlay bg-[var(--color-ink-900)]">
      {/* Background Image with Deep Gradient Scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-home-photo.png"
          alt="SGRG Group Infrastructure"
          fill
          className="object-cover opacity-35"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-ink-900)]/90 via-[var(--color-brand-navy)]/80 to-[var(--color-ink-900)]" />
      </div>

      {/* Interactive Particle Mesh Canvas */}
      <ParticleCanvas />

      {/* Hero Content */}
      <div className="container relative z-20 pt-36 pb-20">
        <div className="max-w-3xl">
          {/* Status Pulse Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 glass-dark rounded-full px-4 py-2 mb-8 border border-white/15 shadow-lg"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
            </span>
            <span className="text-[13px] text-white/90 font-medium">
              Over 25 Years Building India&apos;s Infrastructure Backbone
            </span>
          </motion.div>

          {/* Editorial Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            className="text-display-xl text-white mb-6 font-bold tracking-tight"
          >
            Engineering India&apos;s
            <br />
            <span className="bg-gradient-to-r from-[var(--color-brand-amber)] via-[#FF8C38] to-[var(--color-brand-orange)] bg-clip-text text-transparent">
              Infrastructure
            </span>
            {" "}Scale
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="text-body-lg text-white/80 max-w-xl mb-10 leading-relaxed font-normal"
          >
            From raw quarry sourcing to expressway project delivery — 5 integrated entities,
            an owned fleet of 500+ tippers, and 2,000+ completed engagements driving nation-building.
          </motion.p>

          {/* Interactive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/about" className="btn btn-primary shadow-lg shadow-[var(--color-brand-orange)]/30">
              Discover Our Story
            </Link>
            <Link href="/projects" className="btn btn-light backdrop-blur-xs">
              View Verified Projects
            </Link>
          </motion.div>
        </div>

        {/* 3D Floating Metric Perspective Chips */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="hidden xl:flex flex-col gap-4 absolute right-8 top-1/2 -translate-y-1/2"
        >
          {[
            { icon: Building2, label: "Completed Projects", value: "2,000+" },
            { icon: Truck, label: "Owned Fleet", value: "500+ Tippers" },
            { icon: TrendingUp, label: "Recurring Clients", value: "250+ Partners" },
            { icon: ShieldCheck, label: "Track Record", value: "25+ Years" },
          ].map((chip, i) => (
            <motion.div
              key={chip.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0 + i * 0.12 }}
              whileHover={{ scale: 1.04, x: -6 }}
              className="glass-dark rounded-2xl px-5 py-4 flex items-center gap-3.5 min-w-[210px] border border-white/15 shadow-2xl backdrop-blur-md cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                <chip.icon className="w-5 h-5 text-[var(--color-brand-amber)]" />
              </div>
              <div>
                <div className="text-white font-bold text-[18px] leading-tight">
                  {chip.value}
                </div>
                <div className="text-white/60 text-[12px] font-medium mt-0.5">
                  {chip.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[11px] tracking-widest uppercase font-semibold">
          Explore Ecosystem
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
