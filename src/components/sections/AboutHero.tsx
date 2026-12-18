"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, FileText } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoSwap } from "@/components/ui/PhotoSwap";
import { RotatingRoles } from "@/components/ui/RotatingRoles";
import { t } from "@/lib/i18n";
import { profile } from "@/data/profile";

export function AboutHero() {
  const { lang } = useLang();
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative overflow-hidden border-t border-line py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-spark to-transparent opacity-60" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_minmax(300px,1.05fr)_1fr]">
          {/* kiri — sapaan, nama, peran berganti */}
          <Reveal className="order-2 text-center lg:order-1 lg:text-left">
            <p className="eyebrow mb-2 text-spark">{t.hero.greeting[lang]}</p>

            <h2 className="display text-[clamp(2.1rem,5.4vw,3.9rem)]">
              <span className="block">Muhammad</span>
              <span className="relative inline-block">
                <motion.span
                  className="absolute inset-x-[-0.14em] bottom-[0.06em] top-[0.12em] -z-10 origin-left rounded-[0.12em] bg-spark"
                  initial={reduce ? undefined : { scaleX: 0 }}
                  whileInView={reduce ? undefined : { scaleX: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                />
                <span className="relative text-accent-fg">Rihdo</span>
              </span>
              <span className="block">Izwan</span>
            </h2>

            <RotatingRoles
              roles={[...profile.roles[lang]]}
              className="mt-4 flex items-center justify-center font-display text-base font-bold text-fg-muted lg:justify-start"
            />

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-bold text-bg transition-transform hover:-translate-y-0.5"
              >
                {t.hero.viewWork[lang]}
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-bold transition-colors hover:border-spark hover:text-spark"
              >
                <FileText className="h-4 w-4" />
                {t.hero.downloadCv[lang]}
              </a>
            </div>
          </Reveal>

          {/* tengah — foto */}
          <div className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-none">
            <PhotoSwap
              base={profile.photo}
              reveal={profile.photoAlt}
              alt={profile.name}
              hint={t.hero.photoHint[lang]}
              hintTouch={t.hero.photoHintTouch[lang]}
            />
          </div>

          {/* kanan — bio */}
          <Reveal delay={0.1} className="order-3">
            <div className="relative border-l-2 border-highlight pl-5 lg:pl-6">
              <p className="text-base leading-relaxed text-fg-muted sm:text-lg">{profile.bio[lang]}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
