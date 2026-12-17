"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

/**
 * Dua foto bertumpuk. Foto kedua tampil di dalam lingkaran yang mengikuti kursor.
 * Di layar sentuh, ketuk untuk menukar seluruh foto.
 */
export function PhotoSwap({
  base,
  reveal,
  alt,
  hint,
}: {
  base: string;
  reveal: string;
  alt: string;
  hint: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [tapped, setTapped] = useState(false);

  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const radius = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 320, damping: 32, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 320, damping: 32, mass: 0.4 });
  const sr = useSpring(radius, { stiffness: 220, damping: 28 });

  const clip = useTransform([sx, sy, sr], ([x, y, r]) => `circle(${r}% at ${x}% ${y}%)`);
  const tiltX = useTransform(sx, [0, 100], [8, -8]);
  const tiltY = useTransform(sy, [0, 100], [6, -6]);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      mx.set(((e.clientX - box.left) / box.width) * 100);
      my.set(((e.clientY - box.top) / box.height) * 100);
    },
    [mx, my],
  );

  return (
    <div
      ref={ref}
      onMouseEnter={() => {
        setActive(true);
        radius.set(34);
      }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        setActive(false);
        radius.set(0);
      }}
      onClick={() => setTapped((v) => !v)}
      className="group relative select-none"
      style={{ cursor: active ? "none" : "pointer" }}
    >
      <motion.div style={{ x: tiltX, y: tiltY }} className="relative">
        <Image
          src={base}
          alt={alt}
          width={1000}
          height={1333}
          priority
          className="w-full object-contain"
        />

        <motion.div
          style={{ clipPath: tapped ? "circle(150% at 50% 50%)" : clip }}
          className="absolute inset-0"
          aria-hidden="true"
        >
          <Image src={reveal} alt="" width={1000} height={1333} className="w-full object-contain" />
        </motion.div>
      </motion.div>

      {/* titik kursor khusus */}
      <motion.span
        style={{ left: useTransform(sx, (v) => `${v}%`), top: useTransform(sy, (v) => `${v}%`) }}
        className={`pointer-events-none absolute z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-spark shadow-[0_0_14px_var(--spark)] transition-opacity duration-200 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />

      <p className="mt-4 text-center text-xs text-fg-muted opacity-70 transition-opacity group-hover:opacity-0">
        {hint}
      </p>
    </div>
  );
}
