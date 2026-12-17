"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Bolt } from "@/components/ui/Bolt";
import { t } from "@/lib/i18n";

type Poster = { src: string; left: string; top: string; width: string; rotate: number };

/** Three depth bands. Each band is scaled about the viewport centre, so
 *  posters near the edge sweep outward while the centre stays readable. */
const BANDS: { depth: number; opacity: number; posters: Poster[] }[] = [
  {
    depth: 2.1,
    opacity: 0.45,
    posters: [
      { src: "/works/pekan-pemuda-2025.webp", left: "5%", top: "11%", width: "clamp(96px, 11vw, 210px)", rotate: -7 },
      { src: "/works/comfest-2026.webp", left: "80%", top: "8%", width: "clamp(88px, 10vw, 195px)", rotate: 6 },
      { src: "/works/posternova-2026.webp", left: "3%", top: "63%", width: "clamp(104px, 12vw, 225px)", rotate: 5 },
      { src: "/works/nac-week-2026.webp", left: "83%", top: "66%", width: "clamp(96px, 11vw, 210px)", rotate: -5 },
    ],
  },
  {
    depth: 3.6,
    opacity: 0.75,
    posters: [
      { src: "/works/ideafest-2026.webp", left: "71%", top: "36%", width: "clamp(120px, 14vw, 250px)", rotate: 5 },
      { src: "/works/agritonic-2026.webp", left: "14%", top: "28%", width: "clamp(120px, 14vw, 250px)", rotate: -4 },
    ],
  },
  {
    depth: 6.4,
    opacity: 1,
    posters: [
      { src: "/works/satria-data-sic-2026.webp", left: "7%", top: "42%", width: "clamp(150px, 19vw, 320px)", rotate: -6 },
      { src: "/works/tektan-spectra-2026.webp", left: "75%", top: "14%", width: "clamp(142px, 18vw, 305px)", rotate: 7 },
      { src: "/works/impression-spectra-2026.webp", left: "41%", top: "74%", width: "clamp(136px, 17vw, 290px)", rotate: -4 },
    ],
  },
];

export function ParallaxIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const welcomeOpacity = useTransform(scrollYProgress, [0.22, 0.42, 0.78, 0.94], [0, 1, 1, 0]);
  const welcomeScale = useTransform(scrollYProgress, [0.22, 0.55], [0.82, 1]);
  const welcomeBlur = useTransform(scrollYProgress, [0.22, 0.45], ["blur(14px)", "blur(0px)"]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);
  const vignette = useTransform(scrollYProgress, [0, 0.8], [0.25, 0.85]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.28]);
  const videoFade = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0]);

  return (
    <section ref={ref} id="home" className="relative h-[260vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-bg">
        {reduce ? (
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.1] dark:opacity-60"
            style={{ backgroundImage: "url(/bg-intro-poster.webp)" }}
            aria-hidden="true"
          />
        ) : (
          <motion.div
            style={{ scale: videoScale, opacity: videoFade }}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <video
              className="h-full w-full object-cover opacity-[0.1] dark:opacity-60"
              src="/bg-intro.mp4"
              poster="/bg-intro-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </motion.div>
        )}

        <div className="grid-field pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

        {!reduce &&
          BANDS.map((band, i) => (
            <Band key={i} progress={scrollYProgress} depth={band.depth} opacity={band.opacity} posters={band.posters} />
          ))}

        {reduce && (
          <div className="pointer-events-none absolute inset-0">
            {BANDS.flatMap((b) => b.posters).map((p) => (
              <PosterTile key={p.src + p.left} poster={p} />
            ))}
          </div>
        )}

        <motion.div
          style={reduce ? undefined : { opacity: vignette }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,var(--bg)_72%)]"
          aria-hidden="true"
        />

        <motion.div
          style={reduce ? undefined : { opacity: welcomeOpacity }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_32%_at_center,var(--bg)_38%,transparent_80%)]"
          aria-hidden="true"
        />

        <motion.div
          style={
            reduce
              ? undefined
              : { opacity: welcomeOpacity, scale: welcomeScale, filter: welcomeBlur }
          }
          className="absolute inset-0 grid place-items-center px-4"
        >
          <h1 className="display text-center text-[clamp(1.9rem,8vw,6rem)]">
            <span className="block text-fg-muted">{t.intro.welcomeTop[lang]}</span>
            <span className="flex items-baseline justify-center gap-[0.08em]">
              {t.intro.welcomeBottom[lang]}
              <Bolt className="h-[0.58em] w-auto text-spark" />
            </span>
          </h1>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { opacity: hintOpacity }}
          className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-1 text-fg-muted"
        >
          <span className="eyebrow">{t.hero.scroll[lang]}</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}

function Band({
  progress,
  depth,
  opacity,
  posters,
}: {
  progress: MotionValue<number>;
  depth: number;
  opacity: number;
  posters: Poster[];
}) {
  const scale = useTransform(progress, [0, 1], [1, depth]);
  const fade = useTransform(progress, [0, 0.55, 0.9], [opacity, opacity, 0]);
  const blur = useTransform(progress, [0.6, 1], ["blur(0px)", "blur(6px)"]);

  return (
    <motion.div
      style={{ scale, opacity: fade, filter: blur }}
      className="pointer-events-none absolute inset-0 will-change-transform"
      aria-hidden="true"
    >
      {posters.map((p) => (
        <PosterTile key={p.src + p.left} poster={p} />
      ))}
    </motion.div>
  );
}

function PosterTile({ poster }: { poster: Poster }) {
  return (
    <div
      className="absolute overflow-hidden rounded-md shadow-2xl ring-1 ring-white/10"
      style={{
        left: poster.left,
        top: poster.top,
        width: poster.width,
        aspectRatio: "4 / 5",
        transform: `rotate(${poster.rotate}deg)`,
      }}
    >
      <Image src={poster.src} alt="" fill sizes="20vw" className="object-cover" />
    </div>
  );
}
