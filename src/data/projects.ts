/**
 * PROYEK WEB — proyek yang dikembangkan sendiri / bersama tim.
 */
export type Project = {
  slug: string;
  name: string;
  tagline: { id: string; en: string };
  description: { id: string; en: string };
  role: { id: string; en: string };
  year: number;
  team?: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "ggl-busters",
    name: "GGL Busters",
    tagline: { id: "Kampanye digital edukasi — tim GGL Busters", en: "Digital education campaign — GGL Busters team" },
    description: {
      id: "Situs kampanye yang saya kembangkan untuk tim GGL Busters. Tolong ganti paragraf ini dengan penjelasan versimu: masalah yang diangkat, apa yang kamu bangun, dan hasilnya.",
      en: "Campaign site I developed for the GGL Busters team. Replace this paragraph with your own account: the problem, what you built, and the outcome.",
    },
    role: { id: "Pengembang Web", en: "Web Developer" },
    year: 2026,
    team: "GGL Busters — Universitas Jambi",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/ggl-busters.webp",
  },
  {
    slug: "sahabat-kampus",
    name: "Sahabat Kampus",
    tagline: { id: "Platform perlindungan mahasiswa dari kekerasan", en: "Student protection platform against campus violence" },
    description: {
      id: "Aplikasi web dengan pendekatan 3R — Recognize, Report, Recover — yang menyatukan edukasi, pelaporan, dan pemulihan dalam satu pintu. Tolong ganti paragraf ini dengan penjelasan versimu.",
      en: "A web app built on the 3R approach — Recognize, Report, Recover — bringing education, reporting, and recovery into a single door. Replace this paragraph with your own account.",
    },
    role: { id: "Pengembang Web", en: "Web Developer" },
    year: 2026,
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://sahabat-kampus-unja.netlify.app",
    image: "/projects/sahabat-kampus.webp",
  },
];
