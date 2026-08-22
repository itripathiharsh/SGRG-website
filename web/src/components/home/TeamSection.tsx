"use client";

import Image from "next/image";
import Link from "next/link";
import { team } from "@/data/team";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, staggerChild } from "@/components/motion/Reveal";
import { motion } from "motion/react";
import { ArrowRight, Award, Linkedin } from "lucide-react";

export function TeamSection({ isFullPage = false }: { isFullPage?: boolean }) {
  return (
    <section className="section-pad bg-[var(--color-ink-900)] text-white relative overflow-hidden grid-overlay">
      <div className="container relative z-10">
        <Reveal>
          <SectionHeading
            eyebrow="Leadership"
            title="The Visionaries Building SGRG"
            description="Proven executive leadership steering SGRG Group across infrastructure logistics, automotive engineering, consumer distribution, and cognitive technologies."
            dark
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-6">
          {team.map((member) => (
            <motion.div key={member.name} variants={staggerChild}>
              <div className="group relative rounded-3xl overflow-hidden bg-[var(--color-brand-navy)] border border-white/10 shadow-xl transition-all duration-500 hover:border-[var(--color-brand-amber)]/40 hover:-translate-y-2 flex flex-col h-full">
                {/* Full-Height Portrait */}
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[var(--color-ink-900)]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Atmospheric gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-navy)] via-transparent to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-[19px] font-bold text-white mb-1 group-hover:text-[var(--color-brand-amber)] transition-colors">
                      {member.name}
                    </h4>
                    <p className="text-[13px] text-[var(--color-brand-orange)] font-medium">
                      {member.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </Stagger>

        {!isFullPage && (
          <Reveal className="text-center mt-12">
            <Link href="/team" className="btn btn-light inline-flex items-center gap-2">
              Explore Leadership & Values
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
