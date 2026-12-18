/** Angka ringkasan di bawah profil. Ubah di sini saja. */
export const statsPeriod = { id: "Periode 2026", en: "2026 season" };

export const statsHook = {
  id: "Setiap angka di bawah ini berawal dari satu kanvas kosong.",
  en: "Every number below started as one empty canvas.",
};

export const statsSub = {
  id: "Karya saya diadu di kampus-kampus dari Sumatra sampai Bali.",
  en: "My work has competed at campuses from Sumatra to Bali.",
};

export type Highlight = { value: number; suffix?: string; label: { id: string; en: string } };

export const highlights: Highlight[] = [
  { value: 43, label: { id: "Event diikuti", en: "Competitions entered" } },
  { value: 24, label: { id: "Kampus penyelenggara", en: "Host universities" } },
  { value: 25, label: { id: "Apresiasi", en: "Recognitions" } },
  { value: 54, suffix: "%", label: { id: "Win rate", en: "Win rate" } },
];
