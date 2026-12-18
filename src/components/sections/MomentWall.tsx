"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLang } from "@/components/providers/LanguageProvider";
import { t } from "@/lib/i18n";
import { moments } from "@/data/moments";

type Card = { src: string; w: number; h: number; x: number; y: number; z: number; rot: number; box: number };

/** Foto tersebar di ruang 3D. Kamera bergerak maju; tiap foto membesar, lewat, lalu memudar. */
// Semua dokumentasi disebar di kedalaman berbeda. Pola sebarannya tetap
// (bukan Math.random) supaya tampilan di server dan di browser sama persis.
// Lebar kartu dihitung dari rasio aslinya: foto berdiri dan foto melebar
// mendapat luas layar yang sebanding, jadi tidak ada yang perlu dipotong.
const GAP = 112;
const NEAREST = -400;
const CARDS: Card[] = moments.map((m, i) => {
  const golden = (i * 137.508 * Math.PI) / 180;
  const ring = 250 + ((i * 97) % 280);
  const ratio = m.w / m.h;
  const area = 206 + ((i * 37) % 86);
  return {
    ...m,
    x: Math.round(Math.cos(golden) * ring),
    y: Math.round(Math.sin(golden) * ring * 0.6),
    z: NEAREST - i * GAP,
    rot: ((i * 53) % 15) - 7,
    box: Math.round(area * Math.sqrt(ratio)),
  };
});

// Kartu terjauh harus tetap sempat melewati kamera sebelum scroll habis,
// kalau tidak ada kartu yang titik munculnya jatuh di luar rentang 0 sampai 1.
const DEEPEST = -NEAREST + GAP * (moments.length - 1);
const TRAVEL = DEEPEST + 900;

/** Framer Motion menolak deret keyframe yang turun; ini menjaganya selalu naik. */
function rising(values: number[]): number[] {
  let last = 0;
  return values.map((v) => (last = Math.min(1, Math.max(last, v))));
}

export function MomentWall() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const headOpacity = useTransform(scrollYProgress, [0, 0.04, 0.11], [0, 1, 0]);
  const outroOpacity = useTransform(scrollYProgress, [0.9, 0.98], [0, 1]);

  if (reduce) {
    return (
      <section className="border-t border-line py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="display mb-8 text-[clamp(1.6rem,4vw,2.6rem)]">{t.moments.heading[lang]}</h2>
          <div className="columns-2 gap-4 sm:columns-4 [&>*]:mb-4">
            {CARDS.slice(0, 12).map((c) => (
              <div key={c.src} className="overflow-hidden rounded-xl border border-line">
                <Image src={c.src} alt="" width={c.w} height={c.h} sizes="260px" className="h-auto w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[900vh] border-t border-line">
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
  const stops = rising([appearAt - 0.1, appearAt, passAt, passAt + 0.07]);
  const opacity = useTransform(progress, stops, [0, 1, 1, 0]);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 overflow-hidden rounded-xl border border-white/15 shadow-2xl will-change-transform"
      style={{ width: card.box, transform, opacity, zIndex: index }}
    >
      <Image src={card.src} alt="" width={card.w} height={card.h} sizes="340px" className="h-auto w-full" />
    </motion.div>
  );
}
