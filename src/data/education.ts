export type Education = {
  school: string;
  program: { id: string; en: string };
  period: string;
  detail: { id: string; en: string };
  place: string;
  logo: string;
};

export const education: Education[] = [
  {
    school: "Universitas Jambi",
    program: { id: "S1 Bisnis Digital", en: "B.Sc. Digital Business" },
    period: "2025 — Sekarang",
    detail: { id: "Fakultas Ekonomi dan Bisnis", en: "Faculty of Economics and Business" },
    place: "Muaro Jambi, Jambi",
    logo: "/logos/unja.webp",
  },
  {
    school: "SMK Negeri 1 Kota Jambi",
    program: { id: "Desain Komunikasi Visual", en: "Visual Communication Design" },
    period: "2022 — 2025",
    detail: { id: "Sekolah Menengah Kejuruan", en: "Vocational High School" },
    place: "Kota Jambi, Jambi",
    logo: "/logos/smkn1.webp",
  },
];
