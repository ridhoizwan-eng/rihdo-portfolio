"use client";

import { useState } from "react";
import { GraduationCap, MapPin } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { t } from "@/lib/i18n";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";

export function About() {
  const { lang } = useLang();
  const [group, setGroup] = useState(experience[0].key);
  const activeGroup = experience.find((g) => g.key === group) ?? experience[0];

  return (
    <section id="about" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="01" title={t.about.heading[lang]} />

        <Reveal className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <p className="text-lg leading-relaxed text-fg sm:text-xl">{profile.bio[lang]}</p>
          <div className="space-y-3 self-start border-l-2 border-highlight pl-5">
            <p className="flex items-center gap-2 text-sm text-fg-muted">
              <MapPin className="h-4 w-4 shrink-0 text-spark" />
              {profile.location[lang]}
            </p>
            <p className="flex items-center gap-2 text-sm text-fg-muted">
              <GraduationCap className="h-4 w-4 shrink-0 text-spark" />
              {education[0].program[lang]} — {education[0].school}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {skills.tools.map((tool) => (
                <span key={tool} className="chip rounded-full px-3 py-1 text-xs font-semibold">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Education */}
        <Reveal className="mt-20">
          <h3 className="eyebrow mb-6 text-fg-muted">{t.about.education[lang]}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {education.map((e) => (
              <div key={e.school} className="card rounded-2xl p-6">
                <p className="font-display text-xs font-bold text-spark">{e.period}</p>
                <h4 className="mt-2 font-display text-xl font-extrabold">{e.school}</h4>
                <p className="mt-1 text-sm text-fg-muted">{e.program[lang]}</p>
                <p className="text-sm text-fg-muted">{e.detail[lang]}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-highlight px-3 py-1 text-xs font-bold text-navy-900">{e.score}</span>
                  <span className="text-xs text-fg-muted">{e.place}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Experience */}
        <Reveal className="mt-20">
          <h3 className="eyebrow mb-6 text-fg-muted">{t.about.experience[lang]}</h3>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.about.experience[lang]}>
            {experience.map((g) => (
              <button
                key={g.key}
                role="tab"
                aria-selected={group === g.key}
                onClick={() => setGroup(g.key)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  group === g.key ? "bg-fg text-bg" : "chip hover:border-spark hover:text-spark"
                }`}
              >
                {g.label[lang]}
                <span className="ml-2 opacity-60">{g.items.length}</span>
              </button>
            ))}
          </div>

          <ol className="mt-8 space-y-px overflow-hidden rounded-2xl border border-line bg-line">
            {activeGroup.items.map((item) => (
              <li key={`${item.org}-${item.period[lang]}`} className="bg-bg p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h4 className="font-display text-lg font-extrabold">{item.role[lang]}</h4>
                  <span className="font-display text-xs font-bold text-spark">{item.period[lang]}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-fg-muted">
                  {item.org} · {item.place} · {item.mode[lang]}
                </p>
                <ul className="prose-measure mt-4 space-y-1.5">
                  {item.points[lang].map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-fg-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-highlight" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Skills */}
        <Reveal className="mt-20 grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="eyebrow mb-4 text-fg-muted">{t.about.hardSkills[lang]}</h3>
            <ul className="flex flex-wrap gap-2">
              {skills.hard[lang].map((s) => (
                <li key={s} className="rounded-lg border border-line-strong px-3 py-1.5 text-sm font-semibold">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-4 text-fg-muted">{t.about.softSkills[lang]}</h3>
            <ul className="flex flex-wrap gap-2">
              {skills.soft[lang].map((s) => (
                <li key={s} className="chip rounded-lg px-3 py-1.5 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
