"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { Bolt } from "@/components/ui/Bolt";
import { t } from "@/lib/i18n";
import { profile } from "@/data/profile";

export function Footer() {
  const { lang } = useLang();
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="border-t border-line">
      <div className="bolt-rule" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-10">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-fg text-bg">
            <Bolt className="h-4 w-4 text-highlight" />
          </span>
          <p className="text-sm text-fg-muted">
            © {year} {profile.name}. {t.footer.rights[lang]}
          </p>
        </div>
        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-xs font-bold transition-colors hover:border-spark hover:text-spark"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          {t.footer.backToTop[lang]}
        </a>
      </div>
    </footer>
  );
}
