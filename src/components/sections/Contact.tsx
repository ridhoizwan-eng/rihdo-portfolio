"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Guestbook } from "@/components/sections/Guestbook";
import { t } from "@/lib/i18n";
import { profile, socials } from "@/data/profile";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

const field =
  "peer w-full rounded-xl border border-line bg-bg px-4 pb-2.5 pt-6 text-sm outline-none transition-all placeholder-transparent focus:border-spark focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--spark)_14%,transparent)]";
const label =
  "pointer-events-none absolute left-4 top-2 text-[11px] font-semibold text-fg-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-spark";

export function Contact() {
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!FORMSPREE_ID) return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-20 md:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--spark),transparent_68%)] opacity-[0.13] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="05" title={t.contact.heading[lang]} lead={t.contact.lead[lang]} />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <Reveal>
              <form
                onSubmit={submit}
                className="relative overflow-hidden rounded-2xl border border-line bg-bg-raised p-6 sm:p-8"
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-spark to-transparent"
                  aria-hidden="true"
                />
                <div className="space-y-3">
                  <div className="relative">
                    <input id="cf-name" name="name" required placeholder=" " className={field} />
                    <label htmlFor="cf-name" className={label}>
                      {t.contact.name[lang]}
                    </label>
                  </div>
                  <div className="relative">
                    <input id="cf-email" name="email" type="email" required placeholder=" " className={field} />
                    <label htmlFor="cf-email" className={label}>
                      {t.contact.email[lang]}
                    </label>
                  </div>
                  <div className="relative">
                    <textarea id="cf-msg" name="message" required rows={5} placeholder=" " className={`${field} resize-y`} />
                    <label htmlFor="cf-msg" className={label}>
                      {t.contact.message[lang]}
                    </label>
                  </div>
                </div>

                {!FORMSPREE_ID ? (
                  <p className="mt-4 rounded-lg border border-dashed border-line-strong px-4 py-3 text-xs text-fg-muted">
                    {t.contact.notConfigured[lang]}
                  </p>
                ) : (
                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileHover={reduce ? undefined : { y: -2 }}
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-bold text-bg shadow-[0_0_28px_-8px_var(--spark)] disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                    {status === "sending" ? t.contact.sending[lang] : t.contact.send[lang]}
                  </motion.button>
                )}

                {status === "sent" && <p className="mt-3 text-sm font-semibold text-spark">{t.contact.sent[lang]}</p>}
                {status === "error" && <p className="mt-3 text-sm text-red-500">{t.contact.failed[lang]}</p>}
              </form>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
                  { icon: Phone, text: profile.phone, href: `tel:${profile.whatsapp}` },
                  { icon: MapPin, text: profile.location[lang] },
                ].map(({ icon: Icon, text, href }) => {
                  const inner = (
                    <>
                      <Icon className="h-4 w-4 shrink-0 text-spark" />
                      <span className="truncate text-xs font-semibold">{text}</span>
                    </>
                  );
                  return href ? (
                    <a
                      key={text}
                      href={href}
                      className="flex items-center gap-2.5 rounded-xl border border-line bg-bg-raised px-4 py-3 transition-colors hover:border-spark"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={text} className="flex items-center gap-2.5 rounded-xl border border-line bg-bg-raised px-4 py-3">
                      {inner}
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-line bg-bg-raised p-6 sm:p-8">
                <h3 className="eyebrow mb-4 text-fg-muted">{t.contact.findMe[lang]}</h3>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target={s.url.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-spark"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs font-bold">{s.label}</span>
                          <span className="block truncate text-[11px] text-fg-muted">{s.handle}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-spark" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <Guestbook />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
