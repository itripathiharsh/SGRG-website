export const motionConfig = {
  ease: [0.22, 0.61, 0.36, 1] as const,
  duration: {
    fast: 0.2,
    base: 0.45,
    slow: 0.8,
  },
  stagger: 0.08,
};

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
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
  initial: { opacity: 0, scale: 0.92 },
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
