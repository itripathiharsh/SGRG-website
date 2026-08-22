"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { companies } from "@/data/companies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, staggerChild } from "@/components/motion/Reveal";
import { ArrowUpRight } from "lucide-react";

export function CompanyShowcase() {
  return (
    <section className="section-pad bg-mesh-light relative overflow-hidden">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Our Companies"
            title="Five Verticals. One Vision."
            description="Each SGRG company operates as a specialist in its domain, while together they form an unrivalled infrastructure ecosystem."
          />
        </Reveal>

        <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {companies.map((company) => (
            <motion.div key={company.slug} variants={staggerChild}>
              <Link
                href={`/companies/${company.slug}`}
                className="card group block h-full"
              >
                <div className="relative h-44 -mx-[28px] -mt-[28px] mb-5 rounded-t-[14px] overflow-hidden">
                  <Image
                    src={company.heroImage}
                    alt={company.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <span className="text-eyebrow text-[var(--color-brand-amber)] text-[11px] block mb-2">
                  {company.legal}
                </span>
                <h3 className="text-h4 text-[var(--color-brand-navy)] mb-2 flex items-center gap-2 group-hover:text-[var(--color-brand-orange)] transition-colors duration-300">
                  {company.name}
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </h3>
                <p className="text-[14px] text-[var(--color-body)] line-clamp-2">
                  {company.tagline}
                </p>
              </Link>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
