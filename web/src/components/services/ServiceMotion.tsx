"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { getIcon } from "@/lib/icons";
import { motionConfig } from "@/lib/motion";
import { cn } from "@/lib/utils";

/*
 * `initial` never depends on useReducedMotion(): it is null on the server, so
 * branching there breaks hydration. Reduced motion only changes durations.
 */

/** Hero copy: children rise in one after another as the page opens. */
export function HeroCopy({ children }: { children: ReactNode[] }) {
  const reduced = useReducedMotion();
  return (
    <>
      {children.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.8,
            ease: motionConfig.ease,
            delay: reduced ? 0 : 0.1 + i * 0.1,
          }}
        >
          {child}
        </motion.div>
      ))}
    </>
  );
}

/** Hero artwork: slides in, then drifts slowly with a passing sheen. */
export function HeroArt({
  src,
  position,
  narrow,
}: {
  src: string;
  position: string;
  /** Keeps artwork with signage in it clear of the headline. */
  narrow?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={cn(
        "absolute inset-y-0 right-0 w-full overflow-hidden lg:top-[76px]",
        narrow
          ? "lg:w-[60%] lg:[mask-image:linear-gradient(90deg,transparent_2%,#000_18%)]"
          : "lg:w-[70%] lg:[mask-image:linear-gradient(90deg,transparent_3%,rgba(0,0,0,0.4)_22%,#000_40%)]"
      )}
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: reduced ? 0 : 1.3, ease: motionConfig.ease }}
    >
      <div className="hero-drift absolute inset-0">
        <Image
          src={src}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 70vw, 100vw"
          style={{ objectPosition: position }}
          className="object-cover"
        />
      </div>
      <span aria-hidden className="hero-sheen" />
      <div className="absolute inset-0 bg-[#0b1a2e]/75 lg:hidden" />
    </motion.div>
  );
}

/** Orange rule that draws itself above each section heading. */
export function AccentRule({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={cn(
        "mb-4 block h-[3px] w-11 origin-left bg-[var(--color-brand-orange)]",
        className
      )}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: reduced ? 0 : 0.8, ease: motionConfig.ease }}
    />
  );
}

/** Slanted capability photo, moving slightly against the scroll. */
export function BandImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div
      ref={ref}
      className="band-slant relative aspect-[1.65] overflow-hidden lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[44%]"
    >
      <motion.div
        style={{ y }}
        className="absolute -inset-y-[5%] inset-x-0 motion-reduce:!transform-none"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 44vw, 100vw"
          className="object-cover object-left"
        />
      </motion.div>
    </div>
  );
}

/**
 * Process steps. They enter in order, then a highlight walks along the chain
 * for as long as the section is on screen. Hovering a step selects it and
 * holds the walk.
 *
 * The highlight is a colour fade, so it also runs for visitors who have
 * turned animations off; only the movement (lift, nudge) is dropped for them.
 */
export function ProcessFlow({ steps }: { steps: { icon: string; label: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const entered = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!inView || held) return;
    const timer = setInterval(
      () => setActive((current) => (current + 1) % steps.length),
      1600
    );
    return () => clearInterval(timer);
  }, [inView, held, steps.length]);

  return (
    <ol
      ref={ref}
      onMouseLeave={() => setHeld(false)}
      className={cn(
        "grid grid-cols-2 gap-3 lg:flex lg:items-center lg:gap-0",
        steps.length % 2 === 1 && "max-lg:[&>li:last-child]:col-span-2"
      )}
    >
      {steps.map((step, i) => {
        const Icon = getIcon(step.icon);
        const on = active === i;
        const delay = reduced ? 0 : i * 0.13;
        return (
          <Fragment key={step.label}>
            <motion.li
              className="lg:flex-1"
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                setActive(i);
                setHeld(true);
              }}
              initial={{ opacity: 0, y: 18 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: reduced ? 0 : 0.6, ease: motionConfig.ease, delay }}
            >
              <div
                className={cn(
                  "step-fade flex h-full min-h-[118px] flex-col items-center justify-center gap-2.5 rounded-2xl border px-3 py-4 text-center transition-[background-color,border-color,box-shadow,translate] duration-500",
                  on
                    ? "border-[var(--color-brand-orange)]/60 bg-white shadow-[0_16px_34px_-18px_rgba(255,99,27,0.6)] motion-safe:-translate-y-1.5"
                    : "border-[var(--color-line)] bg-[#eff2f6]"
                )}
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.6}
                  className={cn(
                    "step-fade h-7 w-7 transition-[color,scale] duration-500",
                    on ? "text-[var(--color-brand-orange)] motion-safe:scale-[1.18]" : "text-[var(--color-brand-navy)]"
                  )}
                />
                <span className="max-w-[14ch] text-[15px] font-medium leading-snug text-[var(--color-brand-navy)]">
                  {step.label}
                </span>
              </div>
            </motion.li>
            {i < steps.length - 1 && (
              <motion.li
                aria-hidden
                className="hidden w-11 flex-shrink-0 justify-center lg:flex"
                initial={{ opacity: 0, x: -10 }}
                animate={entered ? { opacity: 1, x: 0 } : undefined}
                transition={{
                  duration: reduced ? 0 : 0.45,
                  ease: motionConfig.ease,
                  delay: reduced ? 0 : delay + 0.12,
                }}
              >
                <ArrowRight
                  className={cn(
                    "step-fade h-5 w-5 text-[var(--color-brand-orange)] transition-[opacity,translate] duration-500",
                    on ? "motion-safe:translate-x-1.5" : "opacity-40"
                  )}
                />
              </motion.li>
            )}
          </Fragment>
        );
      })}
    </ol>
  );
}
