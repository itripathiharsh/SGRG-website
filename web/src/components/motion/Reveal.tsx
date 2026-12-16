"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";
import { motionConfig } from "@/lib/motion";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  /** Adds a slight scale-up. Use for hero panels and feature cards, not body text. */
  scale?: boolean;
  /** Override the travel distance in px. */
  distance?: number;
}

const { x: DX, y: DY } = motionConfig.offset;

function offsetFor(direction: Direction, distance?: number) {
  const x = distance ?? DX;
  const y = distance ?? DY;
  switch (direction) {
    case "up":
      return { y, x: 0 };
    case "down":
      return { y: -y, x: 0 };
    case "left":
      return { x, y: 0 };
    case "right":
      return { x: -x, y: 0 };
    default:
      return { x: 0, y: 0 };
  }
}

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  scale = false,
  distance,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-12% 0px -8% 0px" });
  const reduced = useReducedMotion();

  // `initial` must not depend on `reduced`: the hook resolves to null during
  // SSR and to the real value on the client, so branching here would emit
  // different markup on each side and break hydration. Reduced motion is
  // honoured purely through the transition, which collapses to a snap.
  const offset = offsetFor(direction, distance);
  const from = {
    opacity: 0,
    ...offset,
    ...(scale ? { scale: 0.975 } : {}),
  };
  const to = { opacity: 1, x: 0, y: 0, ...(scale ? { scale: 1 } : {}) };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={from}
      animate={isInView ? to : from}
      transition={{
        duration: reduced ? 0 : motionConfig.duration.base,
        ease: motionConfig.ease,
        delay: reduced ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  /** Delay before the first child starts. */
  initialDelay?: number;
}

/**
 * Wraps a group so its children animate in sequence. Pair with
 * `<StaggerItem>` (or the `staggerChild` variants) on each child.
 */
export function Stagger({
  children,
  className,
  staggerDelay = motionConfig.stagger,
  initialDelay = 0,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-12% 0px -8% 0px" });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduced ? 0 : staggerDelay,
            delayChildren: reduced ? 0 : initialDelay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/** A child of <Stagger>. Inherits the parent's sequencing. */
export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        // Same note as in Reveal: keep `hidden` free of `reduced`.
        hidden: { opacity: 0, y: motionConfig.offset.y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduced ? 0 : motionConfig.duration.base,
            ease: motionConfig.ease,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export const staggerChild = {
  hidden: { opacity: 0, y: motionConfig.offset.y },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionConfig.duration.base,
      ease: motionConfig.ease as unknown as [number, number, number, number],
    },
  },
};
