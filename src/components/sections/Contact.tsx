"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Guestbook } from "@/components/sections/Guestbook";
import { t } from "@/lib/i18n";
import { profile, socials } from "@/data/profile";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export function Contact() {
  const { lang } = useLang();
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
    <section id="contact" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="03" title={t.contact.heading[lang]} lead={t.contact.lead[lang]} />

        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-5">
            <form onSubmit={submit} className="card rounded-2xl p-6 sm:p-8">
              <div className="space-y-3">
                <input
                  name="name"
                  required
                  placeholder={t.contact.name[lang]}
                  className="w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm outline-none focus:border-spark"
                />
                <input
                  name="email"
                  type="email"
                  required
                  placeholder={t.contact.email[lang]}
                  className="w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm outline-none focus:border-spark"
                />
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder={t.contact.message[lang]}
                  className="w-full resize-y rounded-lg border border-line bg-bg px-4 py-3 text-sm outline-none focus:border-spark"
                />
              </div>

              {!FORMSPREE_ID ? (
                <p className="mt-4 rounded-lg border border-dashed border-line-strong px-4 py-3 text-xs text-fg-muted">
                  {t.contact.notConfigured[lang]}
                </p>
              ) : (
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-bold text-bg disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {status === "sending" ? t.contact.sending[lang] : t.contact.send[lang]}
                </button>
              )}

              {status === "sent" && <p className="mt-3 text-sm font-semibold text-spark">{t.contact.sent[lang]}</p>}
              {status === "error" && <p className="mt-3 text-sm text-red-500">{t.contact.failed[lang]}</p>}
            </form>

            <div className="card rounded-2xl p-6 sm:p-8">
              <h3 className="eyebrow mb-4 text-fg-muted">{t.contact.findMe[lang]}</h3>
              <ul className="space-y-px overflow-hidden rounded-xl border border-line bg-line">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target={s.url.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="flex items-center justify-between gap-4 bg-bg px-4 py-3 text-sm transition-colors hover:bg-bg-sunken"
                    >
                      <span className="font-bold">{s.label}</span>
                      <span className="truncate text-fg-muted">{s.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-fg-muted">
                {profile.phone} · {profile.location[lang]}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <Guestbook />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
