"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Floaty } from "@/components/ui/Floaty";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { t } from "@/lib/i18n";
import { skills } from "@/data/skills";
import { tools, toolSrc } from "@/data/tools";

export function Skills() {
  const { lang } = useLang();
  const reduce = useReducedMotion();

  return (
    <section className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="03" title={t.about.skills[lang]} />

        <Reveal className="mb-14">
          <h3 className="eyebrow mb-6 text-fg-muted">{t.about.tools[lang]}</h3>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.file}
                initial={reduce ? undefined : { opacity: 0, scale: 0.8 }}
                whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: Math.min(i, 10) * 0.045, ease: [0.16, 1, 0.3, 1] }}
                whileHover={reduce ? undefined : { y: -6, scale: 1.06 }}
                className="group flex flex-col items-center gap-2 rounded-xl border border-line bg-gradient-to-b from-bg-raised/90 to-transparent px-2 py-4 backdrop-blur-sm transition-colors hover:border-spark"
              >
                <Floaty seed={i} distance={6} tilt={3}>
                  <Image
                    src={toolSrc(tool.file)}
                    alt={tool.name}
                    width={64}
                    height={64}
                    className="h-10 w-10 object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_14px_rgba(79,228,255,0.75)]"
                  />
                </Floaty>
                <span className="text-center text-[11px] font-semibold leading-tight text-fg-muted">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2">
          <Reveal>
            <h3 className="eyebrow mb-4 text-fg-muted">{t.about.hardSkills[lang]}</h3>
            <ul className="flex flex-wrap gap-2">
              {skills.hard[lang].map((s) => (
                <li
                  key={s}
                  className="rounded-lg border border-line-strong px-3 py-1.5 text-sm font-semibold transition-colors hover:border-spark hover:text-spark"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="eyebrow mb-4 text-fg-muted">{t.about.softSkills[lang]}</h3>
            <ul className="flex flex-wrap gap-2">
              {skills.soft[lang].map((s) => (
                <li key={s} className="chip rounded-lg px-3 py-1.5 text-sm transition-colors hover:text-fg">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
