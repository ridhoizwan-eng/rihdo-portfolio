"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { t } from "@/lib/i18n";

export type LightboxItem = { image: string; title: string; caption?: string };

export function Lightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const { lang } = useLang();
  const open = index !== null;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose, go]);

  const current = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-sm"
          onClick={onClose}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 text-white">
            <p className="truncate font-display text-sm font-bold">{current.title}</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/50">
                {(index ?? 0) + 1} / {items.length}
              </span>
              <button
                type="button"
                aria-label={t.gallery.close[lang]}
                onClick={onClose}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 hover:border-white/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6" onClick={(e) => e.stopPropagation()}>
            {items.length > 1 && (
              <button
                type="button"
                aria-label={t.gallery.prev[lang]}
                onClick={() => go(-1)}
                className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white hover:border-white/60 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={current.image}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="relative h-full w-full max-w-4xl"
            >
              <Image src={current.image} alt={current.title} fill sizes="100vw" className="object-contain" />
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                aria-label={t.gallery.next[lang]}
                onClick={() => go(1)}
                className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white hover:border-white/60 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {current.caption && (
            <p className="px-6 pb-6 text-center text-sm text-white/60">{current.caption}</p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
