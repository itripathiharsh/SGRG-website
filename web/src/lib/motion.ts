export const motionConfig = {
  /**
   * Primary easing — a long, decelerating curve (close to ease-out-expo).
   * Elements arrive quickly then settle slowly, which reads as considered
   * rather than snappy. Used for every entrance.
   */
  ease: [0.16, 1, 0.3, 1] as const,
  /** Shorter curve for hover and state changes that must feel immediate. */
  easeUI: [0.22, 0.61, 0.36, 1] as const,
  duration: {
    fast: 0.25,
    base: 0.7,
    slow: 1.05,
  },
  stagger: 0.07,
  /** Travel distances. Kept small — large offsets read as cheap. */
  offset: {
    y: 22,
    x: 22,
  },
};

export const fadeUp = {
  initial: { opacity: 0, y: motionConfig.offset.y },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: motionConfig.duration.base,
    ease: motionConfig.ease,
  },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: {
    duration: motionConfig.duration.base,
    ease: motionConfig.ease,
  },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  transition: {
    duration: motionConfig.duration.slow,
    ease: motionConfig.ease,
  },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: motionConfig.stagger,
    },
  },
};
