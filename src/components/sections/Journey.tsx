"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Floaty } from "@/components/ui/Floaty";
import { SectionHead } from "@/components/ui/SectionHead";
import { t } from "@/lib/i18n";
import { education } from "@/data/education";
import { experience } from "@/data/experience";

/** Lencana logo instansi; jatuh ke inisial kalau logonya belum ada. */
function OrgMark({ logo, name, size = 56, seed = 0 }: { logo?: string; name: string; size?: number; seed?: number }) {
  const initials = name
    .replace(/[^A-Za-z\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  return (
    <Floaty seed={seed} distance={5} tilt={2.4} className="shrink-0">
      <span
        className="relative grid place-items-center overflow-hidden rounded-xl border border-line-strong bg-bg-sunken/70"
        style={{ width: size, height: size }}
      >
        {logo ? (
          <Image src={logo} alt="" width={size} height={size} className="h-[72%] w-[72%] object-contain" />
        ) : (
          <span className="font-display text-sm font-extrabold text-spark">{initials}</span>
        )}
      </span>
    </Floaty>
  );
}

export function Journey() {
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const [group, setGroup] = useState(experience[0].key);
  const activeGroup = experience.find((g) => g.key === group) ?? experience[0];

  return (
    <section className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="01" title={t.about.education[lang]} />

        <div className="grid gap-5 sm:grid-cols-2">
          {education.map((e, i) => (
            <motion.article
              key={e.school}
              initial={reduce ? undefined : { opacity: 0, y: 34, filter: "blur(8px)" }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.75, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-bg-raised/90 via-bg-raised/55 to-bg-sunken/30 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-spark"
            >
              <span
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-spark opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                aria-hidden="true"
              />
              <div className="flex items-start gap-4">
                <OrgMark logo={e.logo} name={e.school} size={60} seed={i + 2} />
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold text-spark">{e.period}</p>
                  <h3 className="mt-1 font-display text-lg font-extrabold leading-tight">{e.school}</h3>
                  <p className="mt-1 text-sm text-fg-muted">{e.program[lang]}</p>
                  <p className="text-sm text-fg-muted">{e.detail[lang]}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-fg-muted">
                    <GraduationCap className="h-3.5 w-3.5 text-highlight" />
                    {e.place}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-20">
          <SectionHead eyebrow="02" title={t.about.experience[lang]} />

          <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label={t.about.experience[lang]}>
            {experience.map((g) => (
              <button
                key={g.key}
                role="tab"
                aria-selected={group === g.key}
                onClick={() => setGroup(g.key)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-all ${
                  group === g.key
                    ? "bg-fg text-bg shadow-[0_0_24px_-6px_var(--spark)]"
                    : "chip hover:border-spark hover:text-spark"
                }`}
              >
                {g.label[lang]}
                <span className="ml-2 opacity-60">{g.items.length}</span>
              </button>
            ))}
          </div>

          <ol className="relative space-y-5 pl-0 sm:pl-8">
            <span
              className="pointer-events-none absolute left-3 top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-spark via-line to-transparent sm:block"
              aria-hidden="true"
            />
            {activeGroup.items.map((item, i) => (
              <motion.li
                key={`${group}-${item.org}-${item.period.en}`}
                initial={reduce ? undefined : { opacity: 0, x: -26, filter: "blur(6px)" }}
                whileInView={reduce ? undefined : { opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                <span
                  className="absolute -left-[1.52rem] top-7 hidden h-2.5 w-2.5 rounded-full bg-spark shadow-[0_0_12px_2px_var(--spark)] sm:block"
                  aria-hidden="true"
                />
                <article className="overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-bg-raised/90 via-bg-raised/50 to-transparent p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-spark hover:shadow-[0_18px_50px_-24px_var(--spark)] sm:p-7">
                  <div className="flex flex-wrap items-start gap-4">
                    <OrgMark logo={item.logo} name={item.org} seed={i} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h3 className="font-display text-lg font-extrabold">{item.role[lang]}</h3>
                        <span className="font-display text-xs font-bold text-spark">{item.period[lang]}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-fg-muted">
                        {item.org} · {item.place} · {item.mode[lang]}
                      </p>
                    </div>
                  </div>

                  <ul className="prose-measure mt-5 grid gap-1.5 sm:grid-cols-2">
                    {item.points[lang].map((p) => (
                      <li key={p} className="flex gap-3 text-sm text-fg-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-highlight" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
