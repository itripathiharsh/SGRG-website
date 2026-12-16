"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { getIcon } from "@/lib/icons";
import { motionConfig } from "@/lib/motion";
import { ArrowRight } from "lucide-react";

export interface Milestone {
  year: string;
  name: string;
  era: string;
  event: string;
  icon: string;
  href: string;
}

function MilestoneRow({
  milestone,
  index,
  isLatest,
}: {
  milestone: Milestone;
  index: number;
  isLatest: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Fires a little before the row reaches the middle, so the marker lights up
  // just as the drawn rail arrives at it.
  const inView = useInView(ref, { once: true, margin: "-45% 0px -35% 0px" });
  const reduced = useReducedMotion();
  const Icon = getIcon(milestone.icon);

  const lit = inView || isLatest;

  return (
    <div ref={ref} className="relative flex gap-5 md:gap-8 pb-10 last:pb-0">
      {/* Year */}
      <motion.div
        className="hidden md:block w-[72px] shrink-0 text-right pt-2"
        initial={{ opacity: 0, x: -12 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: reduced ? 0 : 0.5, ease: motionConfig.ease }}
      >
        <span
          className={`numeral text-[26px] transition-colors duration-700 ${
            lit ? "text-white" : "text-white/30"
          }`}
        >
          {milestone.year}
        </span>
      </motion.div>

      {/* Marker */}
      <div className="relative z-10 shrink-0">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{
            duration: reduced ? 0 : 0.55,
            ease: [0.34, 1.4, 0.5, 1],
          }}
          className={`relative w-14 h-14 rounded-2xl flex items-center justify-center border transition-colors duration-700 ${
            lit
              ? "bg-[var(--color-brand-orange)] border-[var(--color-brand-orange)]"
              : "bg-[var(--color-ink-900)] border-white/15"
          }`}
        >
          {/* Halo on the current entry. Always rendered so the server and
              client agree on structure; reduced motion just hides it. */}
          {isLatest && (
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-2xl bg-[var(--color-brand-orange)]"
              initial={{ opacity: 0.5, scale: 1 }}
              animate={
                reduced
                  ? { opacity: 0, scale: 1 }
                  : { opacity: [0.5, 0, 0.5], scale: [1, 1.45, 1] }
              }
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
            />
          )}
          <Icon
            className={`relative w-5 h-5 transition-colors duration-700 ${
              lit ? "text-white" : "text-[var(--color-brand-amber)]"
            }`}
          />
        </motion.div>
      </div>

      {/* Card */}
      <motion.div
        className="flex-1 min-w-0 pt-1"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: reduced ? 0 : 0.6,
          ease: motionConfig.ease,
          delay: reduced ? 0 : 0.08,
        }}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2">
          <span className="numeral text-[22px] text-white/85 md:hidden">
            {milestone.year}
          </span>
          <h3 className="text-h4 text-white font-semibold">{milestone.name}</h3>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border transition-colors duration-700 ${
              isLatest
                ? "text-[var(--color-brand-amber)] border-[var(--color-brand-amber)]/40 bg-[var(--color-brand-amber)]/10"
                : "text-white/40 border-white/15"
            }`}
          >
            {milestone.era}
          </span>
        </div>
        <p className="text-[15px] text-white/55 leading-relaxed max-w-xl">
          {milestone.event}
        </p>
        <Link
          href={milestone.href}
          className="group inline-flex items-center gap-1.5 mt-3 text-[13px] font-semibold text-white/70 hover:text-[var(--color-brand-amber)] transition-colors"
        >
          Explore
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </div>
  );
}

export function JourneyTimeline({ milestones }: { milestones: Milestone[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  // The rail draws itself as the list scrolls past.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 72%", "end 55%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });
  const scaleY = smooth;

  return (
    <div ref={containerRef} className="relative max-w-4xl mx-auto mt-4">
      {/* Unlit track */}
      <div className="absolute left-[27px] md:left-[95px] top-4 bottom-4 w-px bg-white/10" />

      {/* Lit section, drawn on scroll */}
      <motion.div
        aria-hidden
        style={{ scaleY, transformOrigin: "top" }}
        className="absolute left-[27px] md:left-[95px] top-4 bottom-4 w-px bg-gradient-to-b from-[var(--color-brand-orange)] via-[var(--color-brand-amber)] to-[var(--color-brand-orange)]"
      />

      {milestones.map((m, i) => (
        <MilestoneRow
          key={m.year}
          milestone={m}
          index={i}
          isLatest={i === milestones.length - 1}
        />
      ))}
    </div>
  );
}
