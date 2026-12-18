"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLang } from "@/components/providers/LanguageProvider";
import { t } from "@/lib/i18n";

type Card = { src: string; x: number; y: number; z: number; rot: number; w: number };

/** Foto tersebar di ruang 3D. Kamera bergerak maju; tiap foto membesar, lewat, lalu memudar. */
const CARDS: Card[] = [
  { src: "/moments/placeholder-1.webp", x: -300, y: -120, z: -2400, rot: -7, w: 230 },
  { src: "/moments/placeholder-2.webp", x: 280, y: 60, z: -2100, rot: 5, w: 210 },
  { src: "/moments/placeholder-3.webp", x: -120, y: 180, z: -1800, rot: 3, w: 250 },
  { src: "/moments/placeholder-4.webp", x: 360, y: -180, z: -1500, rot: -5, w: 220 },
  { src: "/moments/placeholder-5.webp", x: -380, y: 90, z: -1200, rot: 6, w: 240 },
  { src: "/moments/placeholder-6.webp", x: 140, y: -200, z: -900, rot: -4, w: 200 },
  { src: "/moments/placeholder-7.webp", x: -200, y: -40, z: -600, rot: 4, w: 260 },
  { src: "/moments/placeholder-8.webp", x: 320, y: 170, z: -300, rot: -6, w: 230 },
];

const TRAVEL = 2800;

export function MomentWall() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const headOpacity = useTransform(scrollYProgress, [0, 0.1, 0.22], [0, 1, 0]);
  const outroOpacity = useTransform(scrollYProgress, [0.82, 0.95], [0, 1]);

  if (reduce) {
    return (
      <section className="border-t border-line py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="display mb-8 text-[clamp(1.6rem,4vw,2.6rem)]">{t.moments.heading[lang]}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CARDS.map((c) => (
              <div key={c.src} className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line">
                <Image src={c.src} alt="" fill sizes="220px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[340vh] border-t border-line">
      <div
        className="sticky top-0 flex h-screen items-center justify-center overflow-hidden"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }} aria-hidden="true">
          {CARDS.map((card, i) => (
            <MomentCard key={card.src} card={card} progress={scrollYProgress} index={i} />
          ))}
        </div>

        <motion.div style={{ opacity: headOpacity }} className="pointer-events-none relative z-10 px-4 text-center">
          <p className="eyebrow mb-3 text-spark">{t.moments.eyebrow[lang]}</p>
          <h2 className="display text-[clamp(1.8rem,5vw,3.4rem)]">{t.moments.heading[lang]}</h2>
        </motion.div>

        <motion.div style={{ opacity: outroOpacity }} className="pointer-events-none absolute inset-x-0 bottom-24 px-4 text-center">
          <p className="display text-[clamp(1.4rem,3.6vw,2.4rem)] text-fg-muted">{t.moments.outro[lang]}</p>
        </motion.div>
      </div>
    </section>
  );
}

function MomentCard({ card, progress, index }: { card: Card; progress: MotionValue<number>; index: number }) {
  // Tiap kartu berangkat dari kedalaman berbeda, jadi mereka lewat bergantian.
  const z = useTransform(progress, [0, 1], [card.z, card.z + TRAVEL]);
  const transform = useTransform(
    z,
    (v) => `translate3d(calc(-50% + ${card.x}px), calc(-50% + ${card.y}px), ${v}px) rotateZ(${card.rot}deg)`,
  );

  // Muncul dari kabut, tajam di tengah, lalu memudar saat melewati kamera.
  const appearAt = (-card.z - 400) / TRAVEL;
  const passAt = (-card.z + 320) / TRAVEL;
  const opacity = useTransform(
    progress,
    [Math.max(0, appearAt - 0.12), Math.max(0.01, appearAt), Math.min(0.99, passAt), Math.min(1, passAt + 0.08)],
    [0, 1, 1, 0],
  );

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 aspect-[4/5] overflow-hidden rounded-xl border border-white/15 shadow-2xl will-change-transform"
      style={{ width: card.w, transform, opacity, zIndex: index }}
    >
      <Image src={card.src} alt="" fill sizes="300px" className="object-cover" />
    </motion.div>
  );
}
