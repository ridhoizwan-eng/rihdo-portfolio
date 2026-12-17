"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { t } from "@/lib/i18n";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { lang } = useLang();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={t.a11y.toggleTheme[lang]}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-fg-muted transition-colors hover:border-spark hover:text-spark"
    >
      {mounted && isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function LangToggle() {
  const { lang, toggle } = useLang();
  return (
    <button
      type="button"
      aria-label={t.a11y.toggleLang[lang]}
      onClick={toggle}
      className="flex h-9 items-center gap-1 rounded-full border border-line-strong px-1 text-[11px] font-bold tracking-wide"
    >
      <span className={`rounded-full px-2 py-1 transition-colors ${lang === "id" ? "bg-fg text-bg" : "text-fg-muted"}`}>ID</span>
      <span className={`rounded-full px-2 py-1 transition-colors ${lang === "en" ? "bg-fg text-bg" : "text-fg-muted"}`}>EN</span>
    </button>
  );
}
