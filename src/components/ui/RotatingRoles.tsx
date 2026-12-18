"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/** Mengetik tiap peran bergantian, dengan kursor berkedip. */
export function RotatingRoles({ roles, className = "" }: { roles: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [len, setLen] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = roles[index];
    if (!erasing && len === word.length) {
      const hold = setTimeout(() => setErasing(true), 1700);
      return () => clearTimeout(hold);
    }
    if (erasing && len === 0) {
      setErasing(false);
      setIndex((i) => (i + 1) % roles.length);
      return;
    }
    const tick = setTimeout(() => setLen((l) => l + (erasing ? -1 : 1)), erasing ? 32 : 68);
    return () => clearTimeout(tick);
  }, [len, erasing, index, roles, reduce]);

  if (reduce) {
    return <p className={className}>{roles.join(" · ")}</p>;
  }

  return (
    <p className={className} aria-label={roles.join(", ")}>
      <span aria-hidden="true">{roles[index].slice(0, len)}</span>
      <span
        className="ml-0.5 inline-block w-[2px] translate-y-[2px] self-stretch bg-spark align-middle"
        style={{ height: "1em", animation: "blink 1s steps(2, start) infinite" }}
        aria-hidden="true"
      />
    </p>
  );
}
