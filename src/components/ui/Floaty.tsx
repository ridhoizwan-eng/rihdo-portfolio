"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Membuat isinya mengambang pelan dengan sendirinya.
 * Tiap elemen diberi ritme sedikit berbeda lewat `seed` supaya tidak serempak.
 */
export function Floaty({
  children,
  seed = 0,
  distance = 9,
  tilt = 1.6,
  className = "",
}: {
  children: ReactNode;
  seed?: number;
  distance?: number;
  tilt?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  const dur = 5.2 + (seed % 5) * 0.9;
  const delay = (seed % 7) * 0.45;

  return (
    <motion.div
      className={className}
      animate={{ y: [0, -distance, 0, distance * 0.55, 0], rotate: [0, tilt, 0, -tilt * 0.7, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}
