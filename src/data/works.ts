/**
 * KARYA DESAIN
 * Gambar ada di: public/works/ — WebP, lebar 1200 px.
 * `aspect` mengikuti rasio asli gambar supaya tidak terpotong.
 * Teks `brief` boleh kamu rapikan sendiri — itu yang dibaca pengunjung saat hover.
 */
export type Work = {
  slug: string;
  title: { id: string; en: string };
  brief: { id: string; en: string };
  category: "infografis" | "poster" | "kolaborasi";
  year: number;
  role: { id: string; en: string };
  tools: string[];
  image: string;
  aspect: "4/5" | "5/4";
  award?: { id: string; en: string };
};

export const workCategoryLabel: Record<Work["category"], { id: string; en: string }> = {
  infografis: { id: "Infografis", en: "Infographic" },
  poster: { id: "Poster", en: "Poster" },
  kolaborasi: { id: "Kolaborasi", en: "Collaboration" },
};

const CD = ["CorelDraw"];
const CDC = ["CorelDraw", "Canva"];

export const works: Work[] = [
  {
    slug: "baja-hijau",
    title: { id: "Baja Hijau atau Emisi Biru?", en: "Green Steel or Blue Emissions?" },
    brief: {
      id: "Analisis dekarbonisasi sektor hard-to-abate industri baja Indonesia menuju target Net Zero 2060.",
      en: "Decarbonising Indonesia's hard-to-abate steel sector on the road to Net Zero 2060.",
    },
    category: "infografis", year: 2026,
    role: { id: "Desainer & Penyusun Data", en: "Designer & Data Lead" },
    tools: CD, image: "/works/satria-data-sic-2026.webp", aspect: "4/5",
    award: { id: "Top 12 Nasional — Satria Data SIC", en: "National Top 12 — Satria Data SIC" },
  },
  {
    slug: "agrivoltaik-selada",
    title: { id: "Agrivoltaik Selada", en: "Lettuce Agrivoltaics" },
    brief: {
      id: "Panel surya dan budidaya selada di lahan yang sama — satu lahan, dua panen.",
      en: "Solar panels and lettuce farming on the same plot — one field, two harvests.",
    },
    category: "infografis", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CD, image: "/works/tektan-spectra-2026.webp", aspect: "4/5",
    award: { id: "Juara 2 Nasional — TEKTAN SPECTRA", en: "2nd Place National — TEKTAN SPECTRA" },
  },
  {
    slug: "visora",
    title: { id: "VISORA", en: "VISORA" },
    brief: {
      id: "Platform belajar visual: belajar lebih visual, berbagi ide, ciptakan dampak.",
      en: "A visual learning platform: learn visually, share ideas, make an impact.",
    },
    category: "infografis", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CD, image: "/works/impression-spectra-2026.webp", aspect: "4/5",
    award: { id: "Juara 3 Nasional — Impression SPECTRA", en: "3rd Place National — Impression SPECTRA" },
  },
  {
    slug: "rooted",
    title: { id: "Rooted", en: "Rooted" },
    brief: {
      id: "Akar budaya Nusantara sebagai pijakan generasi muda.",
      en: "Indonesian cultural roots as a footing for the young generation.",
    },
    category: "infografis", year: 2025,
    role: { id: "Desainer", en: "Designer" },
    tools: CDC, image: "/works/pekan-pemuda-2025.webp", aspect: "4/5",
    award: { id: "Juara 3 Nasional — Pekan Pemuda", en: "3rd Place National — Pekan Pemuda" },
  },
  {
    slug: "kemerdekaan-tanpa-batas",
    title: { id: "Kemerdekaan Tanpa Batas", en: "Freedom Without Limits" },
    brief: {
      id: "Keberagaman Nusantara sebagai wajah kemerdekaan yang tidak berjarak.",
      en: "Indonesia's diversity as the face of a freedom that excludes no one.",
    },
    category: "infografis", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CD, image: "/works/comfest-2026.webp", aspect: "4/5",
    award: { id: "Juara 2 Nasional — COMFEST", en: "2nd Place National — COMFEST" },
  },
  {
    slug: "bojang-sphere",
    title: { id: "Bojang-Sphere", en: "Bojang-Sphere" },
    brief: {
      id: "Inovasi ekonomi sirkular 3-in-1 berbasis bonggol jagung untuk rumah tangga di Muaro Jambi.",
      en: "A 3-in-1 circular economy innovation from corn cobs for households in Muaro Jambi.",
    },
    category: "infografis", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CD, image: "/works/nac-week-2026.webp", aspect: "4/5",
    award: { id: "Juara 3 Nasional — NAC Week", en: "3rd Place National — NAC Week" },
  },
  {
    slug: "rumihealth",
    title: { id: "RumiHealth", en: "RumiHealth" },
    brief: {
      id: "Deteksi dini penyakit ruminansia berbasis gejala, dengan telekonsultasi veteriner digital.",
      en: "Symptom-based early detection for ruminant disease, with digital veterinary teleconsultation.",
    },
    category: "infografis", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CD, image: "/works/agritonic-2026.webp", aspect: "4/5",
    award: { id: "Grand Finalis Nasional — AGRITONIC 1.0", en: "National Grand Finalist — AGRITONIC 1.0" },
  },
  {
    slug: "digital-economy",
    title: { id: "Digital Economy", en: "Digital Economy" },
    brief: {
      id: "Peluang dan tantangan ekonomi digital bagi generasi muda Indonesia.",
      en: "The openings and the pitfalls of the digital economy for young Indonesians.",
    },
    category: "infografis", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CD, image: "/works/posternova-2026.webp", aspect: "4/5",
    award: { id: "Top 10 Nasional — POSTERNOVA", en: "National Top 10 — POSTERNOVA" },
  },
  {
    slug: "pelepisket",
    title: { id: "Pelepisket", en: "Pelepisket" },
    brief: {
      id: "Pemanfaatan batang pisang jadi produk bernilai — limbah kebun yang berubah jadi pendapatan.",
      en: "Turning banana stems into a product with value — farm waste converted into income.",
    },
    category: "poster", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CD, image: "/works/ideafest-2026.webp", aspect: "4/5",
    award: { id: "Juara 1 Nasional — IDEAFEST", en: "1st Place National — IDEAFEST" },
  },

  {
    slug: "feed-creshome",
    title: { id: "Creshome Official", en: "Creshome Official" },
    brief: {
      id: "Konten feed Instagram untuk komunitas Creshome — menjaga satu identitas visual lintas puluhan unggahan.",
      en: "Instagram feed content for the Creshome community — holding one visual identity across dozens of posts.",
    },
    category: "kolaborasi", year: 2026,
    role: { id: "Tim Desainer Media Sosial", en: "Social Media Design Team" },
    tools: ["Canva", "Adobe Lightroom"], image: "/works/sosmed-creshome.webp", aspect: "5/4",
  },
  {
    slug: "feed-duta-parlemen-muda",
    title: { id: "Duta Parlemen Muda", en: "Duta Parlemen Muda" },
    brief: {
      id: "Materi promosi digital untuk ajang Duta Parlemen Muda.",
      en: "Digital promotional material for the Duta Parlemen Muda programme.",
    },
    category: "kolaborasi", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CDC, image: "/works/sosmed-duta-parlemen-muda.webp", aspect: "5/4",
  },
  {
    slug: "feed-elok-printing",
    title: { id: "Elok Printing", en: "Elok Printing" },
    brief: {
      id: "Konten promosi jasa percetakan — menerjemahkan daftar layanan jadi sesuatu yang enak dilihat.",
      en: "Promotional content for a print service — turning a service list into something worth looking at.",
    },
    category: "kolaborasi", year: 2025,
    role: { id: "Desain & Marketing", en: "Design & Marketing" },
    tools: CD, image: "/works/sosmed-elok-printing.webp", aspect: "5/4",
  },
  {
    slug: "feed-exist",
    title: { id: "UKM EXIST Universitas Jambi", en: "UKM EXIST Universitas Jambi" },
    brief: {
      id: "Publikasi kegiatan organisasi lewat media sosial kampus.",
      en: "Publicising organisation activities across campus social media.",
    },
    category: "kolaborasi", year: 2026,
    role: { id: "Divisi Hubungan Masyarakat", en: "Public Relations Division" },
    tools: CDC, image: "/works/sosmed-exist.webp", aspect: "5/4",
  },
  {
    slug: "feed-ggl-busters",
    title: { id: "GGL Busters", en: "GGL Busters" },
    brief: {
      id: "Identitas visual kampanye GGL Busters untuk kanal media sosialnya.",
      en: "Visual identity for the GGL Busters campaign across its social channels.",
    },
    category: "kolaborasi", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CDC, image: "/works/sosmed-ggl-busters.webp", aspect: "5/4",
  },
  {
    slug: "feed-pkkmb-feb-unja",
    title: { id: "PKKMB FEB UNJA 2026", en: "PKKMB FEB UNJA 2026" },
    brief: {
      id: "Materi visual penyambutan mahasiswa baru Fakultas Ekonomi dan Bisnis.",
      en: "Welcome visuals for new students at the Faculty of Economics and Business.",
    },
    category: "kolaborasi", year: 2026,
    role: { id: "Desainer", en: "Designer" },
    tools: CD, image: "/works/sosmed-pkkmb-feb-unja.webp", aspect: "5/4",
  },
];

/** Tiga karya yang tampil di intro parallax, dari depan ke belakang. */
export const featuredSlugs = ["baja-hijau", "agrivoltaik-selada", "visora"] as const;
