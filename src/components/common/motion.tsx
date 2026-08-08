"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import {
  fadeInUp,
  pageTransition,
  staggerContainer,
  staggerItem,
} from "@/lib/motion";

/**
 * Opt-in, in-page motion primitives built on the shared tokens in
 * `@/lib/motion`. Use these instead of hand-rolling `motion.*` so element
 * animations stay consistent and reduced-motion-safe across the app.
 *
 * - `FadeIn` — a single section/card that fades + slides in on mount.
 * - `Stagger` + `StaggerItem` — a list/grid whose children enter in sequence.
 *
 * Page-level transitions are automatic (see `PageTransition`); reach for these
 * only when you want content within a page to animate in.
 */

/** A single element that fades + slides in on mount. */
export function FadeIn({ children, ...props }: HTMLMotionProps<"div">) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      initial="hidden"
      animate="enter"
      variants={fadeInUp}
      transition={shouldReduce ? { duration: 0 } : pageTransition}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Container whose direct `StaggerItem` children enter in sequence. */
export function Stagger({ children, ...props }: HTMLMotionProps<"div">) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      initial="hidden"
      animate="enter"
      variants={shouldReduce ? undefined : staggerContainer}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Child of `Stagger`. */
export function StaggerItem({ children, ...props }: HTMLMotionProps<"div">) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      variants={shouldReduce ? undefined : staggerItem}
      transition={pageTransition}
      {...props}
    >
      {children}
    </motion.div>
  );
}
