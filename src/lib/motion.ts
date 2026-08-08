import type { Transition, Variants } from "motion/react";

/**
 * Shared motion tokens & variants. Every animation in the app pulls its
 * easing / duration / variants from here so transitions stay consistent
 * across pages and components (mirrors how design tokens work for styling).
 *
 * Accessibility: transitions are subtle by design and every motion wrapper
 * must honor `prefers-reduced-motion` (see `PageTransition` and `useReducedMotion`).
 */

/** Smooth ease-out (easeOutQuint) — the default for enter transitions. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Duration tokens (seconds). Keep transitions quick and unobtrusive. */
export const DURATION = {
  fast: 0.18,
  base: 0.28,
  slow: 0.4,
} as const;

/** Default page transition timing. */
export const pageTransition: Transition = {
  duration: DURATION.base,
  ease: EASE_OUT,
};

/** Page enter/exit — subtle fade + short upward slide. */
export const pageVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};

/** Reduced-motion fallback — opacity only, no transform. */
export const reducedVariants: Variants = {
  hidden: { opacity: 0 },
  enter: { opacity: 1 },
  exit: { opacity: 0 },
};

/** Element-level fade-in-up, e.g. a card/section entering on load. */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0 },
};

/** Container that staggers its children's enter animations (use with `staggerItem`). */
export const staggerContainer: Variants = {
  hidden: {},
  enter: {
    transition: { staggerChildren: 0.05, delayChildren: 0.03 },
  },
};

/** Child of `staggerContainer`. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  enter: { opacity: 1, y: 0 },
};
