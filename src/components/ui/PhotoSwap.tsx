"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";

/**
 * Dua foto bertumpuk. Foto kedua muncul di dalam lingkaran bertepi lembut
 * yang mengikuti kursor, jadi peralihannya meleleh, bukan terpotong.
 * Di layar sentuh, ketuk untuk menukar seluruh foto.
 */
export function PhotoSwap({
  base,
  reveal,
  alt,
  hint,
  hintTouch,
}: {
  base: string;
  reveal: string;
  alt: string;
  hint: string;
  hintTouch: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [tapped, setTapped] = useState(false);

  const mx = useMotionValue(50);
  const my = useMotionValue(42);
  const radius = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 300, damping: 30, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 300, damping: 30, mass: 0.4 });
  const sr = useSpring(radius, { stiffness: 180, damping: 26 });

  // Inti benar-benar pekat, hanya bibir luarnya yang melembut.
  // Pita transisi yang lebar bikin dua foto saling tembus, jadi sengaja disempitkan.
  const core = useTransform(sr, (r) => r * 0.88);
  const rim = useTransform(sr, (r) => r * 1.14);
  const revealMask = useMotionTemplate`radial-gradient(circle at ${sx}% ${sy}%, #000 ${core}%, rgba(0,0,0,0.72) ${sr}%, transparent ${rim}%)`;

  const tiltX = useTransform(sx, [0, 100], [10, -10]);
  const tiltY = useTransform(sy, [0, 100], [7, -7]);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      mx.set(((e.clientX - box.left) / box.width) * 100);
      my.set(((e.clientY - box.top) / box.height) * 100);
    },
    [mx, my],
  );

  const fullMask = "radial-gradient(circle at 50% 50%, #000 100%, #000 100%)";

  return (
    <div
      ref={ref}
      onMouseEnter={() => {
        setActive(true);
        radius.set(33);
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
      {/* cahaya di belakang subjek, bikin foto duduk di halaman bukan menempel */}
      <div
        className="pointer-events-none absolute inset-x-[8%] bottom-[6%] top-[10%] -z-10 rounded-[50%] bg-[radial-gradient(ellipse_at_50%_55%,var(--spark),transparent_70%)] opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
        aria-hidden="true"
      />

      <motion.div
        style={{ x: tiltX, y: tiltY }}
        className="relative [mask-image:linear-gradient(to_bottom,#000_52%,rgba(0,0,0,0.75)_74%,rgba(0,0,0,0.28)_90%,transparent_99%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_52%,rgba(0,0,0,0.75)_74%,rgba(0,0,0,0.28)_90%,transparent_99%)]"
      >
        <Image
          src={base}
          alt={alt}
          width={1000}
          height={1333}
          priority
          className="w-full object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.55)]"
        />

        {/* Tirai gelap mengikuti bentuk reveal: menelan rambut, telinga, dan rahang
            supaya yang tersisa hanya maskernya. Foto kedua hanya potongan masker,
            jadi tanpa tirai ini foto asli di bawahnya ikut terlihat. */}
        <motion.div
          style={{
            maskImage: tapped ? fullMask : revealMask,
            WebkitMaskImage: tapped ? fullMask : revealMask,
          }}
          className="absolute inset-0 bg-bg"
          aria-hidden="true"
        />

        <motion.div
          style={{
            maskImage: tapped ? fullMask : revealMask,
            WebkitMaskImage: tapped ? fullMask : revealMask,
          }}
          className="absolute inset-0"
          aria-hidden="true"
        >
          <Image src={reveal} alt="" width={1000} height={1333} className="w-full object-contain" />
        </motion.div>
      </motion.div>

      {/* titik kursor khusus */}
      <motion.span
        style={{ left: useTransform(sx, (v) => `${v}%`), top: useTransform(sy, (v) => `${v}%`) }}
        className={`pointer-events-none absolute z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-spark shadow-[0_0_18px_6px_var(--spark)] transition-opacity duration-200 ${
          active ? "opacity-90" : "opacity-0"
        }`}
        aria-hidden="true"
      />

      <p className="mt-3 text-center text-xs text-fg-muted opacity-70 transition-opacity group-hover:opacity-0">
        <span className="lg:hidden">{hintTouch}</span>
        <span className="hidden lg:inline">{hint}</span>
      </p>
    </div>
  );
}
