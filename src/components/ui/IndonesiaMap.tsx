"use client";

import { motion, useReducedMotion } from "motion/react";
import { INDONESIA_PATH, INDONESIA_VIEWBOX } from "@/data/indonesia";

/** Garis pantai Indonesia sebagai latar neon. Dekoratif, tidak dibaca pembaca layar. */
export function IndonesiaMap({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox={INDONESIA_VIEWBOX}
      className={className}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <path d={INDONESIA_PATH} fill="var(--spark)" opacity={0.07} />
      <motion.path
        d={INDONESIA_PATH}
        stroke="var(--spark)"
        strokeWidth={1.1}
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 0 6px var(--spark))" }}
        initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
        whileInView={reduce ? undefined : { pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 2.6, ease: "easeInOut" }}
      />
    </svg>
  );
}
