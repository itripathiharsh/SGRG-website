"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { motionConfig } from "@/lib/motion";
import { Mountain, Zap, Truck, Building } from "lucide-react";

const stages = [
  {
    id: "sourcing",
    icon: Mountain,
    label: "Raw Sourcing",
    title: "Material Procurement",
    description:
      "Aggregates, fly ash, sand, bitumen, coal, cement, iron & steel — sourced directly from verified quarries, thermal plants, and manufacturing partners across India.",
    color: "var(--color-brand-amber)",
  },
  {
    id: "hub",
    icon: Zap,
    label: "SGRG Intelligent Hub",
    title: "Processing & Quality Control",
    description:
      "Centralised quality checks, vendor coordination, inventory management, and demand matching through our operations hub serving 50+ manufacturers and suppliers.",
    color: "var(--color-brand-orange)",
  },
  {
    id: "logistics",
    icon: Truck,
    label: "Fleet Logistics",
    title: "Transportation at Scale",
    description:
      "500+ owned trucks and tippers, 1000+ affiliated vehicles — route-optimised delivery with driver management, training, and real-time tracking across every project site.",
    color: "var(--color-brand-amber)",
  },
  {
    id: "delivery",
    icon: Building,
    label: "Mega Projects",
    title: "Infrastructure Delivery",
    description:
      "From highways to urban developments — reliable material supply to India's largest contractors including PNC Infratech, KEC International, Apco Infratech, and more.",
    color: "var(--color-brand-orange)",
  },
];

export function Ecosystem() {
  const [activeStage, setActiveStage] = useState(0);
  const [userPicked, setUserPicked] = useState(false);
  const [reflow, setReflow] = useState(0);
  const reduced = useReducedMotion();

  const trackRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  /**
   * Scrollytelling: each stage owns a full viewport of scroll. Whichever
   * step's midpoint is nearest the centre of the screen becomes active, and
   * the detail panel stays pinned alongside. Clicking a stage still works and
   * hands control back to the reader until they scroll again.
   */
  useEffect(() => {
    // Scroll-driven stages only make sense where the detail panel is pinned,
    // i.e. at Tailwind's `lg` and up. Below that the panel sits under the
    // list and the steps are click-driven.
    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches) return;

    // Runs under reduced motion too: swapping which stage is shown is not
    // vestibular motion. Only the panel transition is collapsed below.
    const steps = stepRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!steps.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the viewport centre among those visible.
        let best: { index: number; distance: number } | null = null;
        const centre = window.innerHeight / 2;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = steps.indexOf(entry.target as HTMLDivElement);
          if (index === -1) continue;
          const rect = entry.boundingClientRect;
          const distance = Math.abs(rect.top + rect.height / 2 - centre);
          if (!best || distance < best.distance) best = { index, distance };
        }

        if (best) {
          setUserPicked(false);
          setActiveStage(best.index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    steps.forEach((s) => observer.observe(s));

    // Re-evaluate if the viewport crosses the breakpoint.
    const onChange = () => setReflow((n) => n + 1);
    mq.addEventListener("change", onChange);

    return () => {
      observer.disconnect();
      mq.removeEventListener("change", onChange);
    };
  }, [reflow]);

  const stage = stages[activeStage];
  const progress = (activeStage + 1) / stages.length;

  const selectStage = (i: number) => {
    setUserPicked(true);
    setActiveStage(i);
    const target = stepRefs.current[i];
    target?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section className="bg-white relative">
      <div className="container pt-[var(--spacing-section)]">
        <Reveal>
          <SectionHeading
            eyebrow="How We Operate"
            title="The SGRG Supply Chain Ecosystem"
            description="An integrated pipeline from raw material sourcing through intelligent processing to mega project delivery — powered by 25+ years of infrastructure expertise."
          />
        </Reveal>
      </div>

      <div className="container pb-[var(--spacing-section)]" ref={trackRef}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Scroll steps */}
          <div className="lg:col-span-5">
            {/* Vertical progress rail */}
            <div className="relative">
              <div className="absolute left-[27px] top-4 bottom-4 w-px bg-[var(--color-line)] hidden lg:block" />
              <motion.div
                className="absolute left-[27px] top-4 w-px bg-gradient-to-b from-[var(--color-brand-orange)] to-[var(--color-brand-amber)] hidden lg:block origin-top"
                style={{ bottom: 16 }}
                animate={{ scaleY: progress }}
                transition={{ duration: 0.6, ease: motionConfig.ease }}
              />

              <div className="space-y-4 lg:space-y-0">
                {stages.map((s, i) => {
                  const Icon = s.icon;
                  const isActive = activeStage === i;
                  return (
                    <div
                      key={s.id}
                      ref={(el) => {
                        stepRefs.current[i] = el;
                      }}
                      className="lg:min-h-[58vh] flex lg:items-center"
                    >
                      <button
                        onClick={() => selectStage(i)}
                        aria-current={isActive || undefined}
                        className={`w-full text-left p-5 rounded-2xl border transition-all duration-500 relative z-10 ${
                          isActive
                            ? "bg-[var(--color-brand-navy)] border-[var(--color-brand-navy)] shadow-xl shadow-[var(--color-brand-navy)]/20"
                            : "bg-white border-[var(--color-line)] hover:border-[var(--color-brand-navy)]/25 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500 ${
                              isActive
                                ? "bg-[var(--color-brand-amber)]/20"
                                : "bg-[var(--color-surface)]"
                            }`}
                          >
                            <Icon
                              className={`w-5 h-5 transition-colors duration-500 ${
                                isActive
                                  ? "text-[var(--color-brand-amber)]"
                                  : "text-[var(--color-brand-navy)]/50"
                              }`}
                            />
                          </div>
                          <div className="flex-1">
                            <span
                              className={`text-eyebrow text-[11px] block mb-1 ${
                                isActive
                                  ? "text-[var(--color-brand-amber)]"
                                  : "text-[var(--color-muted)]"
                              }`}
                            >
                              Stage {i + 1}
                            </span>
                            <h4
                              className={`text-h4 transition-colors duration-500 ${
                                isActive
                                  ? "text-white"
                                  : "text-[var(--color-brand-navy)]"
                              }`}
                            >
                              {s.label}
                            </h4>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pinned detail panel */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative min-h-[340px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{
                    duration: reduced ? 0 : 0.45,
                    ease: motionConfig.ease,
                  }}
                  className="bg-[var(--color-brand-navy)] p-8 md:p-11 rounded-3xl relative overflow-hidden"
                >
                  <div
                    className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[90px] opacity-25"
                    style={{ background: stage.color }}
                  />
                  <div className="absolute inset-0 grid-overlay opacity-50" />

                  <div className="relative z-10">
                    <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
                      Stage {activeStage + 1} of {stages.length}
                    </span>
                    <h3 className="text-h2 text-white mb-5">{stage.title}</h3>
                    <div className="rule-gradient-dark w-40 mb-6" />
                    <p className="text-body-lg text-white/60 leading-relaxed">
                      {stage.description}
                    </p>

                    <div className="flex items-center gap-2 mt-10">
                      {stages.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => selectStage(i)}
                          aria-label={`Stage ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            i === activeStage
                              ? "w-10 bg-[var(--color-brand-amber)]"
                              : i < activeStage
                              ? "w-5 bg-[var(--color-brand-amber)]/40"
                              : "w-5 bg-white/15 hover:bg-white/30"
                          }`}
                        />
                      ))}
                      <span className="ml-auto text-[12px] text-white/35 tabular-nums">
                        {userPicked ? "Selected" : "Scroll to advance"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
