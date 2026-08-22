"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-pad bg-white relative overflow-hidden">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Client Feedback"
            title="Voices of Trust"
            description="Hear from the contractors and partners who have experienced our commitment to reliability first-hand."
          />
        </Reveal>

        <Reveal>
          <div className="max-w-3xl mx-auto relative">
            <Quote className="w-12 h-12 text-[var(--color-brand-amber)]/20 absolute -top-2 -left-2" />

            <div className="min-h-[200px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
                  className="text-center px-8"
                >
                  <blockquote className="text-xl md:text-2xl text-[var(--color-brand-navy)] leading-relaxed font-normal italic mb-6">
                    &ldquo;{testimonials[current].quote}&rdquo;
                  </blockquote>
                  <cite className="not-italic">
                    <span className="text-[15px] font-semibold text-[var(--color-brand-navy)]">
                      {testimonials[current].author}
                    </span>
                  </cite>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-[var(--color-line)] flex items-center justify-center text-[var(--color-brand-navy)] hover:border-[var(--color-brand-navy)] transition-colors duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current
                        ? "w-6 bg-[var(--color-brand-orange)]"
                        : "w-2 bg-[var(--color-line)]"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-[var(--color-line)] flex items-center justify-center text-[var(--color-brand-navy)] hover:border-[var(--color-brand-navy)] transition-colors duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
