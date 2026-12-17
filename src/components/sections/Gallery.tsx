"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Code2, ExternalLink, Medal, Trophy } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";
import { t } from "@/lib/i18n";
import { works, workCategoryLabel, type Work } from "@/data/works";
import { projects } from "@/data/projects";
import { certificates, certCategoryLabel, type CertCategory } from "@/data/certificates";
import { awards, awardStats, categoryLabel, levelLabel, type AwardLevel } from "@/data/awards";

type Tab = "works" | "projects" | "certificates" | "awards";

const INITIAL_WORKS = 6;
const INITIAL_CERTS = 9;

export function Gallery() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>("works");

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "works", label: t.gallery.tabs.works[lang], count: works.length },
    { key: "projects", label: t.gallery.tabs.projects[lang], count: projects.length },
    { key: "certificates", label: t.gallery.tabs.certificates[lang], count: certificates.length },
    { key: "awards", label: t.gallery.tabs.awards[lang], count: awards.length },
  ];

  return (
    <section id="work" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="02" title={t.gallery.heading[lang]} lead={t.gallery.lead[lang]} />

        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label={t.gallery.heading[lang]}>
          {tabs.map((item) => (
            <button
              key={item.key}
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => setTab(item.key)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                tab === item.key ? "bg-fg text-bg" : "chip hover:border-spark hover:text-spark"
              }`}
            >
              {item.label}
              <span className="ml-2 opacity-60">{item.count}</span>
            </button>
          ))}
        </div>

        {tab === "works" && <WorksGrid />}
        {tab === "projects" && <ProjectsGrid />}
        {tab === "certificates" && <CertificatesGrid />}
        {tab === "awards" && <AwardsList />}
      </div>
    </section>
  );
}

/* ── Design work ─────────────────────────────── */

function WorksGrid() {
  const { lang } = useLang();
  const [filter, setFilter] = useState<Work["category"] | "all">("all");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const categories = useMemo(() => Array.from(new Set(works.map((w) => w.category))), []);
  const filtered = filter === "all" ? works : works.filter((w) => w.category === filter);
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_WORKS);

  const lightboxItems: LightboxItem[] = filtered.map((w) => ({
    image: w.image,
    title: w.title[lang],
    caption: `${workCategoryLabel[w.category][lang]} · ${w.year} · ${w.tools.join(", ")}`,
  }));

  if (works.length === 0) return <Empty />;

  return (
    <>
      <FilterRow
        options={[{ key: "all", label: t.gallery.all[lang] }, ...categories.map((c) => ({ key: c, label: workCategoryLabel[c][lang] }))]}
        active={filter}
        onChange={(k) => {
          setFilter(k as Work["category"] | "all");
          setExpanded(false);
        }}
      />

      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
        {visible.map((work, i) => (
          <Reveal key={work.slug} delay={Math.min(i, 5) * 0.05}>
            <button
              type="button"
              onClick={() => setOpen(filtered.indexOf(work))}
              className="group block w-full text-left"
            >
              <div
                className="relative overflow-hidden rounded-xl border border-line bg-bg-raised"
                style={{ aspectRatio: work.aspect.replace("/", " / ") }}
              >
                <Image
                  src={work.image}
                  alt={work.title[lang]}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {work.award && (
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-highlight px-2.5 py-1 text-[11px] font-bold text-navy-900">
                    <Trophy className="h-3 w-3" />
                    {work.award[lang]}
                  </span>
                )}
                <p className="absolute inset-x-3 bottom-3 translate-y-2 text-xs text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {work.brief[lang]}
                </p>
              </div>
              <div className="mt-3">
                <h3 className="font-display text-sm font-extrabold leading-snug">{work.title[lang]}</h3>
                <p className="mt-0.5 text-xs text-fg-muted">
                  {workCategoryLabel[work.category][lang]} · {work.year}
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {filtered.length > INITIAL_WORKS && (
        <ShowMore expanded={expanded} onToggle={() => setExpanded((v) => !v)} />
      )}


      <Lightbox items={lightboxItems} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </>
  );
}

/* ── Web projects ────────────────────────────── */

function ProjectsGrid() {
  const { lang } = useLang();

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {projects.map((project, i) => (
        <Reveal key={project.slug} delay={i * 0.06}>
          <article className="card flex h-full flex-col overflow-hidden rounded-2xl">
            <div className="relative aspect-[5/4] border-b border-line bg-bg-sunken">
              <Image
                src={project.image}
                alt={project.name}
                fill
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-extrabold">{project.name}</h3>
                <span className="font-display text-xs font-bold text-spark">{project.year}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-fg-muted">{project.tagline[lang]}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-fg-muted">{project.description[lang]}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-bg-sunken px-3 py-1 text-xs font-bold">{project.role[lang]}</span>
                {project.stack.map((s) => (
                  <span key={s} className="chip rounded-full px-3 py-1 text-xs">
                    {s}
                  </span>
                ))}
              </div>

              {(project.liveUrl || project.repoUrl) && (
                <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-spark hover:underline"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {t.gallery.liveDemo[lang]}
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-fg-muted hover:text-fg"
                    >
                      <Code2 className="h-4 w-4" />
                      {t.gallery.repo[lang]}
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* ── Certificates ────────────────────────────── */

function CertificatesGrid() {
  const { lang } = useLang();
  const [filter, setFilter] = useState<CertCategory | "all">("all");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const categories = useMemo(() => Array.from(new Set(certificates.map((c) => c.category))), []);
  const filtered = filter === "all" ? certificates : certificates.filter((c) => c.category === filter);
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_CERTS);

  const lightboxItems: LightboxItem[] = filtered.map((c) => ({
    image: c.image,
    title: c.title,
    caption: `${c.issuer} · ${c.year}`,
  }));

  if (certificates.length === 0) return <Empty />;

  return (
    <>
      <FilterRow
        options={[{ key: "all", label: t.gallery.all[lang] }, ...categories.map((c) => ({ key: c, label: certCategoryLabel[c][lang] }))]}
        active={filter}
        onChange={(k) => {
          setFilter(k as CertCategory | "all");
          setExpanded(false);
        }}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {visible.map((cert, i) => (
          <Reveal key={`${cert.title}-${i}`} delay={Math.min(i, 6) * 0.04}>
            <button type="button" onClick={() => setOpen(filtered.indexOf(cert))} className="group block w-full text-left">
              <div className="relative aspect-[1.414/1] overflow-hidden rounded-lg border border-line bg-bg-raised">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 50vw, 300px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-2 line-clamp-2 text-xs font-bold leading-snug">{cert.title}</h3>
              <p className="text-[11px] text-fg-muted">
                {cert.issuer} · {cert.year}
              </p>
            </button>
          </Reveal>
        ))}
      </div>

      {filtered.length > INITIAL_CERTS && <ShowMore expanded={expanded} onToggle={() => setExpanded((v) => !v)} />}
      {certificates.some((c) => c.placeholder) && <PlaceholderNote />}

      <Lightbox items={lightboxItems} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </>
  );
}

/* ── Awards ──────────────────────────────────── */

function AwardsList() {
  const { lang } = useLang();
  const [level, setLevel] = useState<AwardLevel | "all">("all");

  const filtered = level === "all" ? awards : awards.filter((a) => a.level === level);
  const years = Array.from(new Set(filtered.map((a) => a.year))).sort((a, b) => b - a);

  return (
    <>
      <FilterRow
        options={[
          { key: "all", label: `${t.gallery.all[lang]} (${awardStats.total})` },
          ...(["nasional", "provinsi", "kota", "universitas"] as AwardLevel[]).map((l) => ({
            key: l,
            label: `${levelLabel[l][lang]} (${awards.filter((a) => a.level === l).length})`,
          })),
        ]}
        active={level}
        onChange={(k) => setLevel(k as AwardLevel | "all")}
      />

      <div className="space-y-12">
        {years.map((year) => (
          <div key={year}>
            <div className="mb-5 flex items-center gap-4">
              <h3 className="display text-3xl text-fg-muted">{year}</h3>
              <span className="h-px flex-1 bg-line" />
              <span className="text-xs font-bold text-fg-muted">
                {filtered.filter((a) => a.year === year).length} {t.awards.count[lang]}
              </span>
            </div>

            <ol className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
              {filtered
                .filter((a) => a.year === year)
                .map((award, i) => (
                  <li key={`${award.competition}-${i}`} className="flex gap-4 bg-bg p-5">
                    <span
                      className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                        award.podium === 1
                          ? "bg-highlight text-navy-900"
                          : award.podium > 0
                            ? "bg-bg-sunken text-spark"
                            : "chip"
                      }`}
                      aria-hidden="true"
                    >
                      {award.podium > 0 ? <Trophy className="h-4 w-4" /> : <Medal className="h-4 w-4" />}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-display text-sm font-extrabold">{award.rank[lang]}</span>
                        <span className="rounded-full border border-line-strong px-2 py-0.5 text-[11px] font-bold text-fg-muted">
                          {levelLabel[award.level][lang]}
                        </span>
                        <span className="text-[11px] font-semibold text-spark">{categoryLabel[award.category][lang]}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold">{award.competition}</p>
                      <p className="text-xs text-fg-muted">
                        {award.organizer} · {award.place}
                      </p>
                    </div>
                  </li>
                ))}
            </ol>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── shared bits ─────────────────────────────── */

function FilterRow({
  options,
  active,
  onChange,
}: {
  options: { key: string; label: string }[];
  active: string;
  onChange: (key: string) => void;
}) {
  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.key}
          type="button"
          onClick={() => onChange(o.key)}
          className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
            active === o.key ? "bg-spark text-accent-fg" : "chip hover:text-fg"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ShowMore({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  const { lang } = useLang();
  return (
    <div className="mt-10 flex justify-center">
      <button
        type="button"
        onClick={onToggle}
        className="rounded-full border border-line-strong px-6 py-3 text-sm font-bold transition-colors hover:border-spark hover:text-spark"
      >
        {expanded ? t.gallery.showLess[lang] : t.gallery.showAll[lang]}
      </button>
    </div>
  );
}

function PlaceholderNote() {
  const { lang } = useLang();
  return (
    <p className="mt-6 rounded-lg border border-dashed border-line-strong px-4 py-3 text-center text-xs text-fg-muted">
      {t.gallery.placeholderNote[lang]}
    </p>
  );
}

function Empty() {
  const { lang } = useLang();
  return <p className="py-16 text-center text-sm text-fg-muted">{t.gallery.empty[lang]}</p>;
}
