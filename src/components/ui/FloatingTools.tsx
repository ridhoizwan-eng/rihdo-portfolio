"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { tools, toolSrc } from "@/data/tools";

type Drop = { file: string; name: string; left: number; top: number; size: number; delay: number; drift: number };

/**
 * Logo tools melayang di seluruh halaman. Bisa ditarik dengan mouse atau jari,
 * lalu kembali mengambang. Dimatikan saat pengguna meminta gerak minimal.
 */
export function FloatingTools() {
  const reduce = useReducedMotion();
  const [drops, setDrops] = useState<Drop[]>([]);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Sebar acak tapi stabil per kunjungan, dan jauhi pita tengah supaya teks tetap terbaca.
    const picks = [tools[0], tools[2], tools[4], tools[5], tools[8], tools[11]];
    setDrops(
      picks.map((t, i) => {
        const leftSide = i % 2 === 0;
        return {
          file: t.file,
          name: t.name,
          left: leftSide ? 0.6 + Math.random() * 2.6 : 96.4 + Math.random() * 2.4,
          top: 8 + Math.floor(i / 2) * 30 + Math.random() * 6,
          size: 28 + Math.round(Math.random() * 14),
          delay: Math.random() * 3,
          drift: 10 + Math.random() * 14,
        };
      }),
    );
  }, []);

  if (reduce || drops.length === 0) return null;

  return (
    <div ref={area} className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden xl:block">
      {drops.map((d) => (
        <motion.div
          key={d.file}
          className="pointer-events-auto absolute cursor-grab active:cursor-grabbing"
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size }}
          drag
          dragElastic={0.18}
          dragConstraints={area}
          dragTransition={{ bounceStiffness: 180, bounceDamping: 16 }}
          whileDrag={{ scale: 1.25, zIndex: 50 }}
          whileHover={{ scale: 1.15 }}
          animate={{ y: [0, -d.drift, 0], rotate: [0, 5, -4, 0] }}
          transition={{
            y: { duration: 6 + d.delay, repeat: Infinity, ease: "easeInOut", delay: d.delay },
            rotate: { duration: 9 + d.delay, repeat: Infinity, ease: "easeInOut", delay: d.delay },
          }}
          title={d.name}
        >
          <Image
            src={toolSrc(d.file)}
            alt=""
            width={d.size}
            height={d.size}
            className="h-full w-full select-none opacity-25 drop-shadow-[0_0_10px_rgba(79,228,255,0.35)] transition-opacity duration-300 hover:opacity-100"
            draggable={false}
          />
        </motion.div>
      ))}
    </div>
  );
}
