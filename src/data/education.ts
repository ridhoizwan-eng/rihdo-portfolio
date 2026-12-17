export type Education = {
  school: string;
  program: { id: string; en: string };
  period: string;
  detail: { id: string; en: string };
  score: string;
  place: string;
};

export const education: Education[] = [
  {
    school: "Universitas Jambi",
    program: { id: "S1 Bisnis Digital", en: "B.Sc. Digital Business" },
    period: "2025 — Sekarang",
    detail: { id: "Fakultas Ekonomi dan Bisnis", en: "Faculty of Economics and Business" },
    score: "IPK 3.85 / 4.00",
    place: "Muaro Jambi, Jambi",
  },
  {
    school: "SMK Negeri 1 Kota Jambi",
    program: { id: "Desain Komunikasi Visual", en: "Visual Communication Design" },
    period: "2022 — 2025",
    detail: { id: "Sekolah Menengah Kejuruan", en: "Vocational High School" },
    score: "Nilai 87.8 / 100",
    place: "Kota Jambi, Jambi",
  },
];
