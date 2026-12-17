"use client";

import { PhotoSwap } from "@/components/ui/PhotoSwap";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, FileText } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { t } from "@/lib/i18n";
import { profile } from "@/data/profile";
import { highlights, statsPeriod } from "@/data/stats";

export function Hero() {
  const { lang } = useLang();
  const reduce = useReducedMotion();

  return (
    <section className="relative border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="relative mx-auto w-full max-w-xs md:max-w-none">
            <div
              className="absolute inset-x-0 bottom-10 top-10 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_55%,var(--spark),transparent_68%)] opacity-25 blur-3xl"
              aria-hidden="true"
            />
            <PhotoSwap
              base={profile.photo}
              reveal={profile.photoAlt}
              alt={profile.name}
              hint={t.hero.photoHint[lang]}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="eyebrow mb-2 text-spark">{t.hero.greeting[lang]}</p>
            <h2 className="display mb-6 text-[clamp(2rem,6vw,4rem)]">{profile.name}</h2>

            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-sm font-bold text-fg-muted sm:text-base">
              {profile.roles[lang].map((role, i) => (
                <span key={role} className="flex items-center gap-3">
                  {i > 0 && <span className="h-1 w-1 rounded-full bg-highlight" aria-hidden="true" />}
                  {role}
                </span>
              ))}
            </p>

            <motion.div
              {...(reduce ? {} : { initial: { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: { once: true }, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } })}
              className="bolt-rule my-6 origin-left"
            />

            <p className="prose-measure text-xl leading-snug sm:text-2xl">{profile.tagline[lang]}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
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
        </div>

        <Reveal delay={0.12}>
          <p className="eyebrow mb-3 mt-14 text-fg-muted">{statsPeriod[lang]}</p>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.label.en} className="bg-bg px-5 py-6">
                <dt className="sr-only">{item.label[lang]}</dt>
                <dd>
                  <span className="display block text-4xl text-spark sm:text-5xl">{item.value}</span>
                  <span className="mt-2 block text-xs font-semibold text-fg-muted">{item.label[lang]}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
