"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { motionConfig } from "@/lib/motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const ROTATE_MS = 7000;

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const next = useCallback(
    () => setCurrent((c) => (c + 1) % testimonials.length),
    []
  );
  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length),
    []
  );

  // Advance on a timer. Held while the pointer is over the block and while
  // the tab is hidden. Reduced motion still rotates — it only strips the
  // travel from the transition — and WCAG 2.2.2 is satisfied by the arrows,
  // dots and hover/focus pause.
  useEffect(() => {
    if (paused || testimonials.length < 2) return;

    const id = window.setInterval(() => {
      if (!document.hidden) next();
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, [paused, next, current]);

  // Keyboard support when the block has focus.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  };

  return (
    <section ref={sectionRef} className="section-pad bg-white relative overflow-hidden">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Client Feedback"
            title="Voices of Trust"
            description="Hear from the contractors and partners who have experienced our commitment to reliability first-hand."
          />
        </Reveal>

        <Reveal>
          <div
            className="max-w-3xl mx-auto relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onKeyDown={onKeyDown}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <Quote className="w-12 h-12 text-[var(--color-brand-amber)]/20 absolute -top-2 -left-2" />

            <div className="min-h-[200px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  // initial/exit stay constant so SSR and client agree;
                  // reduced motion collapses the duration instead.
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{
                    duration: reduced ? 0 : 0.45,
                    ease: motionConfig.ease,
                  }}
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
                {testimonials.map((_, i) => {
                  const active = i === current;
                  return (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`h-2 rounded-full overflow-hidden transition-all duration-500 ${
                        active ? "w-10 bg-[var(--color-line)]" : "w-2 bg-[var(--color-line)]"
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                      aria-current={active || undefined}
                    >
                      {active && (
                        <motion.span
                          // Re-keyed each cycle so the fill restarts in step
                          // with the rotation timer.
                          key={`${current}-${paused}`}
                          className="block h-full rounded-full bg-[var(--color-brand-orange)]"
                          // `initial` stays constant across SSR and client —
                          // reduced motion only collapses the duration.
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{
                            duration: reduced || paused ? 0 : ROTATE_MS / 1000,
                            ease: "linear",
                          }}
                        />
                      )}
                    </button>
                  );
                })}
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
