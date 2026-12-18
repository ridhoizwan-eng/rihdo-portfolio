/**
 * SERTIFIKAT — judul dan penyelenggara dibaca langsung dari tiap lembar sertifikat.
 * Gambar ada di public/certificates/.
 */
export type CertCategory = "lomba" | "juri" | "organisasi";

export type Certificate = {
  title: { id: string; en: string };
  issuer: string;
  event: string;
  year: number;
  category: CertCategory;
  image: string;
};

export const certCategoryLabel: Record<CertCategory, { id: string; en: string }> = {
  lomba: { id: "Lomba", en: "Competition" },
  juri: { id: "Dewan Juri", en: "Jury" },
  organisasi: { id: "Kepanitiaan", en: "Committee" },
};

const C = (id: string, en: string) => ({ id, en });

export const certificates: Certificate[] = [
  {
    title: C("Juara 1 — Lomba Poster Digital", "1st Place — Digital Poster"),
    issuer: "Himpunan Mahasiswa Teknik Sipil Universitas Jambi",
    event: "Civil Fest 2026",
    year: 2026, category: "lomba", image: "/certificates/civilfest-juara1.webp",
  },
  {
    title: C("Juara 1 — National Infographic Competition", "1st Place — National Infographic"),
    issuer: "Himpunan Mahasiswa Manajemen FEB Universitas Jambi",
    event: "MANIFEST 2026",
    year: 2026, category: "lomba", image: "/certificates/manifest-juara1.webp",
  },
  {
    title: C("Juara I — Lomba Essay Nasional", "1st Place — National Essay"),
    issuer: "UKM PIK R RAYA",
    event: "RAYA Festival 2026",
    year: 2026, category: "lomba", image: "/certificates/raya-juara1.webp",
  },
  {
    title: C("Juara 2 — Lomba Poster", "2nd Place — Poster"),
    issuer: "FKIP Universitas Sebelas Maret",
    event: "SEMARFEST 2026",
    year: 2026, category: "lomba", image: "/certificates/semarfest-juara2.webp",
  },
  {
    title: C("Juara 2 — Poster Digital Pendidikan", "2nd Place — Educational Digital Poster"),
    issuer: "Universitas Jambi",
    event: "LIDM 2026",
    year: 2026, category: "lomba", image: "/certificates/lidm-juara2.webp",
  },
  {
    title: C("Juara 3 — Infographic Competition", "3rd Place — Infographic"),
    issuer: "Fakultas Pertanian Universitas Jambi",
    event: "NAC Week 2026",
    year: 2026, category: "lomba", image: "/certificates/nacweek-juara3.webp",
  },
  {
    title: C("Juara 3 — Lomba Desain Poster", "3rd Place — Poster Design"),
    issuer: "FORMATIF FKIP Universitas Lampung",
    event: "Impression x Specta 2026",
    year: 2026, category: "lomba", image: "/certificates/impression-juara3.webp",
  },
  {
    title: C("Juara 3 — Lomba Poster Digital", "3rd Place — Digital Poster"),
    issuer: "FIPP Universitas Negeri Semarang",
    event: "Exploria PGPAUD 2026",
    year: 2026, category: "lomba", image: "/certificates/exploria-juara3.webp",
  },
  {
    title: C("Top 10 Pilihan Publik — Poster", "Top 10 Public Choice — Poster"),
    issuer: "Himpunan Mahasiswa Teknik Kimia Universitas Jambi",
    event: "Chemical Engineering Fair 2026",
    year: 2026, category: "lomba", image: "/certificates/cef-top10.webp",
  },
  {
    title: C("Finalis — Lomba Infografis", "Finalist — Infographic"),
    issuer: "Fakultas Peternakan IPB University",
    event: "AGRITONIC 1.0",
    year: 2026, category: "lomba", image: "/certificates/agritonic-finalis.webp",
  },
  {
    title: C("Finalis — Lomba Essay Nasional", "Finalist — National Essay"),
    issuer: "Sentosa Foundation × Bogor Science Club IPB",
    event: "Idea Festival 5",
    year: 2026, category: "lomba", image: "/certificates/idf5-finalis.webp",
  },
  {
    title: C("Peserta — Lomba Poster Nasional", "Participant — National Poster"),
    issuer: "HIMBIO FKIP Universitas Wiralodra",
    event: "BIO EXPO VIII",
    year: 2026, category: "lomba", image: "/certificates/bioexpo-peserta.webp",
  },
  {
    title: C("Juara 1 — Video Media Kreatif UMKM", "1st Place — Creative UMKM Video"),
    issuer: "UKM UTMC Universitas Jambi",
    event: "Trainer Festival 2024",
    year: 2024, category: "lomba", image: "/certificates/tranfest-juara1.webp",
  },
  {
    title: C("Juara 2 — Lomba Poster Ilmiah", "2nd Place — Scientific Poster"),
    issuer: "Himpunan Mahasiswa Agroteknologi Universitas Padjadjaran",
    event: "Agroscopes 2024",
    year: 2024, category: "lomba", image: "/certificates/agroscopes-juara2.webp",
  },
  {
    title: C("Juara 2 — Lomba Desain Poster", "2nd Place — Poster Design"),
    issuer: "IMADIKA FKIP Universitas Jambi",
    event: "IMADIKA Fun Fest 2024",
    year: 2024, category: "lomba", image: "/certificates/imadika-juara2.webp",
  },
  {
    title: C("Juara I — Lomba Vlog Promo Wisata", "1st Place — Tourism Promo Vlog"),
    issuer: "RRI Jambi",
    event: "Festival Pelajar Nusantara 2023",
    year: 2023, category: "lomba", image: "/certificates/rri-juara1.webp",
  },
  {
    title: C("Dewan Juri — Video Dokumenter", "Jury — Documentary Video"),
    issuer: "Poltekkes Kemenkes Jambi",
    event: "Dies Natalis ke-XXV 2026",
    year: 2026, category: "juri", image: "/certificates/juri-dokumenter.webp",
  },
  {
    title: C("Panitia Pelaksana", "Organising Committee"),
    issuer: "Fakultas Ekonomi dan Bisnis Universitas Jambi",
    event: "PKKMB FEB UNJA 2026",
    year: 2026, category: "organisasi", image: "/certificates/pkkmb-panitia.webp",
  },
];
