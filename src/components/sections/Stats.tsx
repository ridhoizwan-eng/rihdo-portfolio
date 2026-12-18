"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { IndonesiaMap } from "@/components/ui/IndonesiaMap";
import { highlights, statsHook, statsPeriod, statsSub } from "@/data/stats";

export function Stats() {
  const { lang } = useLang();
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-line py-20 md:py-28">
      <IndonesiaMap className="pointer-events-none absolute left-1/2 top-1/2 w-[135%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,transparent_20%,var(--bg)_88%)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl px-4 text-center">
        <Reveal>
          <p className="eyebrow mb-4 text-spark">{statsPeriod[lang]}</p>
          <h2 className="display mx-auto max-w-3xl text-[clamp(1.6rem,4.4vw,2.9rem)]">{statsHook[lang]}</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-fg-muted">{statsSub[lang]}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label.en}
              initial={reduce ? undefined : { opacity: 0, y: 26 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl border border-line bg-bg/70 px-4 py-7 backdrop-blur-sm transition-colors hover:border-spark"
            >
              <span
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ boxShadow: "0 0 34px -6px var(--spark), inset 0 0 22px -14px var(--spark)" }}
                aria-hidden="true"
              />
              <span
                className="display block text-[clamp(2.4rem,7vw,4rem)] text-spark"
                style={{ textShadow: "0 0 26px color-mix(in srgb, var(--spark) 55%, transparent)" }}
              >
                <CountUp to={item.value} suffix={item.suffix} duration={1.4 + i * 0.2} />
              </span>
              <span className="mt-2 block text-xs font-semibold text-fg-muted">{item.label[lang]}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
