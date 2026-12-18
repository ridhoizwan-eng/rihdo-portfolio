"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const SPINS = 2; // putaran penuh sebelum berhenti di angkanya

function Digit({ value, delay, inView }: { value: number; delay: number; inView: boolean }) {
  const reduce = useReducedMotion();
  const steps = SPINS * 10 + value;

  return (
    <span className="relative inline-block overflow-hidden align-baseline" style={{ height: "1em", width: "0.62em" }}>
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col items-center"
        initial={{ y: 0 }}
        animate={inView ? { y: `-${steps}em` } : { y: 0 }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 1.5 + delay * 0.5, delay, ease: [0.2, 0.9, 0.2, 1] }
        }
      >
        {Array.from({ length: SPINS * 10 + 10 }, (_, i) => (
          <span key={i} className="block tabular-nums" style={{ height: "1em", lineHeight: "1em" }}>
            {i % 10}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Angka yang berguling naik seperti odometer, berhenti pas di nilainya. */
export function Odometer({ value, suffix = "", delay = 0 }: { value: number; suffix?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  const digits = String(value).split("").map(Number);

  return (
    <span ref={ref} className="inline-flex items-baseline" aria-label={`${value}${suffix}`}>
      {digits.map((d, i) => (
        <Digit key={i} value={d} delay={delay + i * 0.12} inView={inView} />
      ))}
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
}
