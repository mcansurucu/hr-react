"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { pageTransition, pageVariants, reducedVariants } from "@/lib/motion";

/**
 * Wraps route content so every navigation animates in consistently, keyed so
 * that each page re-mounts and plays its enter transition — the reliable App
 * Router pattern (no router-freezing needed for exit).
 *
 * `keyBy` controls *what counts as a new page*:
 * - `"segment"` (default) keys by the first path segment, so switching top-level
 *   sections animates but navigating **within** a section does not re-animate a
 *   persistent nested layout (e.g. the Settings two-pane shell stays put while
 *   only its content changes). Use this at the top-level layout.
 * - `"path"` keys by the full pathname — use it around the content pane *inside*
 *   a nested master-detail layout so that pane animates on sub-navigation while
 *   the surrounding shell persists.
 *
 * Honors `prefers-reduced-motion`: falls back to an instant opacity change.
 */
export function PageTransition({
  children,
  keyBy = "segment",
}: {
  children: React.ReactNode;
  keyBy?: "segment" | "path";
}) {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();

  const motionKey =
    keyBy === "path" ? pathname : `/${pathname.split("/")[1] ?? ""}`;

  return (
    <motion.div
      key={motionKey}
      initial="hidden"
      animate="enter"
      variants={shouldReduce ? reducedVariants : pageVariants}
      transition={shouldReduce ? { duration: 0 } : pageTransition}
      className="flex w-full flex-1 flex-col"
    >
      {children}
    </motion.div>
  );
}
