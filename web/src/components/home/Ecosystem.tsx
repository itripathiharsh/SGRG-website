"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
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

  return (
    <section className="section-pad bg-white relative overflow-hidden">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="How We Operate"
            title="The SGRG Supply Chain Ecosystem"
            description="An integrated pipeline from raw material sourcing through intelligent processing to mega project delivery — powered by 25+ years of infrastructure expertise."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-8">
          {/* Stage Selector */}
          <Reveal direction="left">
            <div className="space-y-3">
              {stages.map((stage, i) => {
                const Icon = stage.icon;
                const isActive = activeStage === i;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStage(i)}
                    className={`w-full text-left p-5 rounded-2xl transition-all duration-500 border group ${
                      isActive
                        ? "bg-[var(--color-brand-navy)] border-[var(--color-brand-navy)] shadow-xl shadow-[var(--color-brand-navy)]/20"
                        : "bg-white border-[var(--color-line)] hover:border-[var(--color-brand-navy)]/20 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                          isActive
                            ? "bg-[var(--color-brand-amber)]/20"
                            : "bg-[var(--color-surface)]"
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 transition-colors duration-300 ${
                            isActive
                              ? "text-[var(--color-brand-amber)]"
                              : "text-[var(--color-brand-navy)]/50"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span
                            className={`text-eyebrow text-[11px] ${
                              isActive
                                ? "text-[var(--color-brand-amber)]"
                                : "text-[var(--color-muted)]"
                            }`}
                          >
                            Stage {i + 1}
                          </span>
                        </div>
                        <h4
                          className={`text-h4 transition-colors duration-300 ${
                            isActive ? "text-white" : "text-[var(--color-brand-navy)]"
                          }`}
                        >
                          {stage.label}
                        </h4>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Stage Detail */}
          <Reveal direction="right">
            <div className="relative min-h-[320px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
                  className="card-dark bg-[var(--color-brand-navy)] p-8 md:p-10 rounded-3xl relative overflow-hidden"
                >
                  {/* Background accent */}
                  <div
                    className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] opacity-20"
                    style={{ background: stages[activeStage].color }}
                  />

                  <div className="relative z-10">
                    <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
                      Stage {activeStage + 1} of 4
                    </span>
                    <h3 className="text-h3 text-white mb-4">
                      {stages[activeStage].title}
                    </h3>
                    <p className="text-body-lg text-white/60 leading-relaxed">
                      {stages[activeStage].description}
                    </p>

                    {/* Progress dots */}
                    <div className="flex items-center gap-2 mt-8">
                      {stages.map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            i === activeStage
                              ? "w-8 bg-[var(--color-brand-amber)]"
                              : i < activeStage
                              ? "w-4 bg-[var(--color-brand-amber)]/40"
                              : "w-4 bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
