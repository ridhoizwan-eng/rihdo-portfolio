"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/**
 * Map folder tembus pandang. Isinya mengintip dari balik panel depan;
 * saat dipilih, panel turun dan isinya naik.
 */
export function FolderCard({
  label,
  count,
  thumbs,
  active,
  onClick,
  accent = "spark",
}: {
  label: string;
  count: number;
  thumbs: string[];
  active: boolean;
  onClick: () => void;
  accent?: "spark" | "highlight";
}) {
  const reduce = useReducedMotion();
  const glow = accent === "highlight" ? "var(--highlight)" : "var(--spark)";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="group relative block aspect-[5/4] w-full text-left"
    >
      {/* pelat belakang dengan lidah folder */}
      <span
        className="absolute left-0 top-[1%] h-[13%] w-[44%] rounded-t-xl border border-b-0 border-line bg-bg-sunken/80"
        aria-hidden="true"
      />
      <span
        className="absolute inset-x-0 bottom-0 top-[9%] rounded-2xl rounded-tl-none border border-line bg-bg-sunken/80"
        aria-hidden="true"
      />

      {/* isi yang mengintip */}
      <span className="absolute inset-x-[9%] top-[15%] flex items-end justify-center gap-2" aria-hidden="true">
        {thumbs.slice(0, 3).map((src, i) => (
          <motion.span
            key={src + i}
            className="relative block h-0 w-1/3 overflow-hidden rounded-md border border-line-strong pb-[42%] shadow-lg"
            animate={
              reduce
                ? undefined
                : {
                    y: active ? -16 : 0,
                    rotate: active ? (i - 1) * 7 : (i - 1) * 3,
                  }
            }
            transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image src={src} alt="" fill sizes="140px" className="object-cover object-top" />
          </motion.span>
        ))}
      </span>

      {/* panel depan tembus pandang */}
      <motion.span
        className="absolute inset-x-0 bottom-0 top-[38%] rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md dark:bg-white/[0.06]"
        animate={reduce ? undefined : { y: active ? 10 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={active ? { boxShadow: `0 0 36px -8px ${glow}, inset 0 1px 0 0 rgba(255,255,255,0.18)` } : undefined}
        aria-hidden="true"
      />

      {/* label */}
      <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
        <span>
          <span className="display block text-3xl leading-none" style={{ color: glow }}>
            {count}
          </span>
          <span className="mt-1 block text-xs font-bold">{label}</span>
        </span>
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-[10px] font-bold tracking-widest transition-colors ${
            active ? "border-transparent bg-fg text-bg" : "border-line-strong text-fg-muted group-hover:border-spark group-hover:text-spark"
          }`}
          aria-hidden="true"
        >
          •••
        </span>
      </span>
    </button>
  );
}
