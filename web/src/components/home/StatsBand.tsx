"use client";

import { siteConfig } from "@/data/site";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/motion/Reveal";

export function StatsBand() {
  return (
    <section className="bg-mesh-dark relative py-20 overflow-hidden">
      <div className="container">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6">
            {siteConfig.stats.map((stat, i) => (
              <div
                key={stat.label}
                className="text-center group"
              >
                <div className="text-display-lg text-white font-semibold mb-2">
                  <CountUp
                    target={parseInt(stat.value)}
                    suffix={stat.suffix}
                    duration={1.4}
                  />
                </div>
                <div className="text-[14px] text-white/40 font-medium tracking-wide">
                  {stat.label}
                </div>
                {/* Accent line */}
                <div className="h-px w-8 mx-auto mt-4 bg-gradient-to-r from-transparent via-[var(--color-brand-amber)] to-transparent opacity-40 group-hover:opacity-80 group-hover:w-12 transition-all duration-500" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
