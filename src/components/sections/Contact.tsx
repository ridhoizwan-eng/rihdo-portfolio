"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLang } from "@/components/providers/LanguageProvider";
import { SectionHead } from "@/components/ui/SectionHead";
import { t } from "@/lib/i18n";
import { profile, socials } from "@/data/profile";

export function Contact() {
  const { lang } = useLang();
  const reduce = useReducedMotion();

  const rise = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26, filter: "blur(8px)" },
          whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
          viewport: { once: true, margin: "-70px" },
          transition: { duration: 0.75, delay: d, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-24 md:py-32">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/4 h-[560px] w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--spark),transparent_66%)] opacity-[0.16] blur-3xl"
        animate={reduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4">
        <SectionHead eyebrow="05" title={t.contact.heading[lang]} lead={t.contact.lead[lang]} />

        {/* email besar sebagai ajakan utama */}
        <motion.a
          {...rise(0)}
          href={`mailto:${profile.email}`}
          className="group block border-y border-line py-10 text-center transition-colors hover:border-spark"
        >
          <span className="eyebrow mb-4 block text-spark">{t.contact.email[lang]}</span>
          <span className="display inline-flex items-center gap-3 break-all text-[clamp(1.4rem,5.4vw,3.4rem)] transition-colors group-hover:text-spark">
            {profile.email}
            <ArrowUpRight className="h-[0.6em] w-[0.6em] shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </span>
        </motion.a>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <motion.a
            {...rise(0.08)}
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-line bg-gradient-to-br from-bg-raised/90 to-transparent p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-spark hover:shadow-[0_20px_55px_-28px_var(--spark)]"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-bg-sunken text-spark">
              <Phone className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-bold text-fg-muted">WhatsApp</span>
              <span className="block font-display text-lg font-extrabold">{profile.phone}</span>
            </span>
            <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-fg-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-spark" />
          </motion.a>

          <motion.div
            {...rise(0.14)}
            className="flex items-center gap-4 rounded-2xl border border-line bg-gradient-to-br from-bg-raised/90 to-transparent p-6 backdrop-blur-sm"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-bg-sunken text-highlight">
              <MapPin className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-bold text-fg-muted">{t.contact.basedIn[lang]}</span>
              <span className="block font-display text-lg font-extrabold">{profile.location[lang]}</span>
            </span>
          </motion.div>
        </div>

        <motion.div {...rise(0.2)} className="mt-12">
          <h3 className="eyebrow mb-5 text-center text-fg-muted">{t.contact.findMe[lang]}</h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map((s, i) => (
              <motion.li
                key={s.label}
                {...(reduce
                  ? {}
                  : {
                      initial: { opacity: 0, y: 18 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, margin: "-50px" },
                      transition: { duration: 0.5, delay: 0.24 + i * 0.07, ease: [0.16, 1, 0.3, 1] as const },
                    })}
              >
                <a
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-gradient-to-br from-bg-raised/85 to-transparent p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-spark"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-display text-base font-extrabold">{s.label}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-spark" />
                  </span>
                  <span className="truncate text-xs text-fg-muted">{s.handle}</span>
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.p {...rise(0.3)} className="mt-12 flex items-center justify-center gap-2 text-sm text-fg-muted">
          <Mail className="h-4 w-4 text-spark" />
          {t.contact.closing[lang]}
        </motion.p>
      </div>
    </section>
  );
}
