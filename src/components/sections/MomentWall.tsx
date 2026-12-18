"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLang } from "@/components/providers/LanguageProvider";
import { t } from "@/lib/i18n";

type Card = { src: string; x: number; y: number; z: number; rot: number; w: number };

/** Foto tersebar di ruang 3D. Kamera bergerak maju; tiap foto membesar, lewat, lalu memudar. */
// 30 foto disebar di kedalaman berbeda. Pola acaknya tetap (bukan Math.random)
// supaya tampilan di server dan di browser sama persis.
const COUNT = 30;
const CARDS: Card[] = Array.from({ length: COUNT }, (_, i) => {
  const golden = (i * 137.508 * Math.PI) / 180;
  const ring = 240 + ((i * 97) % 260);
  return {
    src: `/moments/placeholder-${i + 1}.webp`,
    x: Math.round(Math.cos(golden) * ring),
    y: Math.round(Math.sin(golden) * ring * 0.62),
    z: -3400 + i * 108,
    rot: ((i * 53) % 15) - 7,
    w: 190 + ((i * 37) % 90),
  };
});

const TRAVEL = 4200;

export function MomentWall() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const headOpacity = useTransform(scrollYProgress, [0, 0.05, 0.14], [0, 1, 0]);
  const outroOpacity = useTransform(scrollYProgress, [0.88, 0.97], [0, 1]);

  if (reduce) {
    return (
      <section className="border-t border-line py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="display mb-8 text-[clamp(1.6rem,4vw,2.6rem)]">{t.moments.heading[lang]}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {CARDS.slice(0, 10).map((c) => (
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
    <section ref={ref} className="relative h-[620vh] border-t border-line">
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
  const appearAt = (-card.z - 900) / TRAVEL;
  const passAt = (-card.z + 420) / TRAVEL;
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
