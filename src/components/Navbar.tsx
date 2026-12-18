"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { LangToggle, ThemeToggle } from "@/components/ui/Toggles";
import { t } from "@/lib/i18n";
import { profile } from "@/data/profile";

const links = [
  { href: "#home", label: t.nav.home },
  { href: "#about", label: t.nav.about },
  { href: "#work", label: t.nav.work },
  { href: "#contact", label: t.nav.contact },
];

export function Navbar() {
  const { lang } = useLang();
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-bg-raised ring-1 ring-line transition-shadow group-hover:shadow-[0_0_20px_-4px_var(--spark)]">
            <Image src={profile.logo} alt="" width={80} height={100} className="h-[78%] w-[78%] object-contain" />
          </span>
          <span className="hidden font-display text-[11px] font-extrabold leading-tight tracking-[0.14em] sm:block">
            MIZI
            <br />
            CREATIEVE DESIGN
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-line bg-bg/70 p-1 backdrop-blur-xl md:flex">
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? "bg-fg text-bg" : "text-fg-muted hover:text-fg"
                }`}
              >
                {link.label[lang]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line-strong md:hidden"
            aria-label={open ? t.a11y.closeMenu[lang] : t.a11y.openMenu[lang]}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-4 rounded-2xl border border-line bg-bg/95 p-2 backdrop-blur-xl md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-fg-muted hover:bg-bg-raised hover:text-fg"
            >
              {link.label[lang]}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
