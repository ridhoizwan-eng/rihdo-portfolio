"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Award, ChevronLeft, ChevronRight, Code2, ExternalLink, Images, Trophy } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { SectionHead } from "@/components/ui/SectionHead";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";
import { t } from "@/lib/i18n";
import { works, workCategoryLabel, type Work } from "@/data/works";
import { projects } from "@/data/projects";
import { certificates, certCategoryLabel } from "@/data/certificates";

type Tab = "works" | "projects" | "awards";

export function Gallery() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>("works");
  const [open, setOpen] = useState<number | null>(null);
  const [workCat, setWorkCat] = useState<Work["category"] | "all">("all");
  const track = useRef<HTMLDivElement>(null);

  const shownWorks = workCat === "all" ? works : works.filter((w) => w.category === workCat);
  const workCats = Array.from(new Set(works.map((w) => w.category)));

  const scrollBy = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.8), behavior: "smooth" });
  }, []);

  const tabs: { key: Tab; label: string; icon: typeof Images; count: number }[] = [
    { key: "works", label: t.gallery.tabs.works[lang], icon: Images, count: works.length },
    { key: "projects", label: t.gallery.tabs.projects[lang], icon: Code2, count: projects.length },
    { key: "awards", label: t.gallery.tabs.awards[lang], icon: Trophy, count: certificates.length },
  ];

  const lightboxItems: LightboxItem[] =
    tab === "works"
      ? shownWorks.map((w) => ({
          image: w.image,
          title: w.title[lang],
          caption: `${workCategoryLabel[w.category][lang]} · ${w.year} · ${w.tools.join(", ")}`,
        }))
      : tab === "awards"
        ? certificates.map((c) => ({
            image: c.image,
            title: c.title[lang],
            caption: `${c.event} · ${c.issuer}`,
          }))
        : projects.map((p) => ({ image: p.image, title: p.name, caption: p.tagline[lang] }));

  return (
    <section id="work" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="04" title={t.gallery.heading[lang]} lead={t.gallery.lead[lang]} />

        {/* tiga tab berikon */}
        <div
          className="mb-10 inline-flex w-full max-w-2xl gap-1 rounded-2xl border border-line bg-bg-raised p-1.5 sm:w-auto"
          role="tablist"
          aria-label={t.gallery.heading[lang]}
        >
          {tabs.map(({ key, label, icon: Icon, count }) => {
            const on = tab === key;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setTab(key);
                  track.current?.scrollTo({ left: 0 });
                }}
                className={`relative flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-bold transition-colors sm:px-6 sm:text-sm ${
                  on ? "text-accent-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-xl bg-spark shadow-[0_0_28px_-6px_var(--spark)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon className="relative h-4 w-4 shrink-0" />
                <span className="relative truncate">{label}</span>
                <span className="relative hidden opacity-60 sm:inline">{count}</span>
              </button>
            );
          })}
        </div>

        {tab === "works" && (
          <div className="mb-6 flex flex-wrap gap-2">
            {(["all", ...workCats] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setWorkCat(c as Work["category"] | "all");
                  track.current?.scrollTo({ left: 0 });
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  workCat === c ? "bg-spark text-accent-fg" : "chip hover:border-spark hover:text-spark"
                }`}
              >
                {c === "all" ? t.gallery.all[lang] : workCategoryLabel[c as Work["category"]][lang]}
              </button>
            ))}
          </div>
        )}

        {/* korsel */}
        <div className="relative">
          <CarouselButton side="left" onClick={() => scrollBy(-1)} label={t.gallery.prev[lang]} />
          <CarouselButton side="right" onClick={() => scrollBy(1)} label={t.gallery.next[lang]} />

          <AnimatePresence mode="wait">
            <motion.div
              key={`${tab}-${workCat}`}
              ref={track}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-6 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {tab === "works" &&
                shownWorks.map((w, i) => (
                  <article
                    key={w.slug}
                    className="group w-[250px] min-w-0 shrink-0 snap-start sm:w-[290px]"
                  >
                    <button type="button" onClick={() => setOpen(i)} className="block w-full text-left">
                      <div
                        className="relative overflow-hidden rounded-2xl border border-line bg-bg-raised"
                        style={{ aspectRatio: w.aspect.replace("/", " / ") }}
                      >
                        <Image
                          src={w.image}
                          alt={w.title[lang]}
                          fill
                          sizes="300px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        {w.award && (
                          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-highlight px-2.5 py-1 text-[10px] font-bold text-navy-900">
                            <Trophy className="h-3 w-3" />
                            {w.award[lang]}
                          </span>
                        )}
                        <p className="absolute inset-x-3 bottom-3 translate-y-2 text-[11px] leading-snug text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          {w.brief[lang]}
                        </p>
                      </div>
                      <h3 className="mt-3 font-display text-sm font-extrabold leading-snug">{w.title[lang]}</h3>
                      <p className="mt-0.5 text-xs text-fg-muted">
                        {workCategoryLabel[w.category][lang]} · {w.year}
                      </p>
                    </button>
                  </article>
                ))}

              {tab === "projects" &&
                projects.map((p) => (
                  <article
                    key={p.slug}
                    className="flex w-[300px] min-w-0 shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-bg-raised transition-colors hover:border-spark sm:w-[400px]"
                  >
                    <div className="relative aspect-[5/4] border-b border-line bg-bg-sunken">
                      <Image src={p.image} alt={p.name} fill sizes="400px" className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-lg font-extrabold">{p.name}</h3>
                        <span className="font-display text-xs font-bold text-spark">{p.year}</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-fg-muted">{p.tagline[lang]}</p>
                      <p className="mt-3 flex-1 text-xs leading-relaxed text-fg-muted">{p.description[lang]}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.stack.map((s) => (
                          <span key={s} className="chip rounded-full px-2.5 py-1 text-[10px]">
                            {s}
                          </span>
                        ))}
                      </div>
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-2 border-t border-line pt-4 text-xs font-bold text-spark hover:underline"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          {t.gallery.liveDemo[lang]}
                        </a>
                      )}
                    </div>
                  </article>
                ))}

              {tab === "awards" &&
                certificates.map((c, i) => (
                  <article
                    key={c.image}
                    className="group w-[300px] min-w-0 shrink-0 snap-start sm:w-[380px]"
                  >
                    <button type="button" onClick={() => setOpen(i)} className="block w-full text-left">
                      <div className="relative aspect-[1.414/1] overflow-hidden rounded-2xl border border-line bg-bg-raised transition-colors group-hover:border-spark">
                        <Image
                          src={c.image}
                          alt={c.title[lang]}
                          fill
                          loading="lazy"
                          sizes="400px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="mt-3 flex items-start gap-2.5">
                        <Award className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                        <div className="min-w-0">
                          <h3 className="font-display text-sm font-extrabold leading-snug">{c.title[lang]}</h3>
                          <p className="mt-0.5 text-xs text-fg-muted">
                            {c.event} · {c.year}
                          </p>
                          <p className="text-[11px] text-fg-muted opacity-75">{c.issuer}</p>
                          <span className="mt-1.5 inline-block rounded-full border border-line-strong px-2 py-0.5 text-[10px] font-bold text-fg-muted">
                            {certCategoryLabel[c.category][lang]}
                          </span>
                        </div>
                      </div>
                    </button>
                  </article>
                ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Lightbox items={lightboxItems} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
      </div>
    </section>
  );
}

function CarouselButton({
  side,
  onClick,
  label,
}: {
  side: "left" | "right";
  onClick: () => void;
  label: string;
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-[38%] z-20 hidden h-11 w-11 place-items-center rounded-full border border-line-strong bg-bg/90 backdrop-blur transition-all hover:border-spark hover:text-spark sm:grid ${
        side === "left" ? "-left-4" : "-right-4"
      }`}
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}
