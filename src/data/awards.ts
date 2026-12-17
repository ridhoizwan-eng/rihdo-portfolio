export type AwardLevel = "nasional" | "provinsi" | "kota" | "universitas";
export type AwardCategory = "poster" | "infografis" | "film" | "video" | "esai" | "olimpiade" | "fotografi" | "desain" | "ideasi";

export type Award = {
  year: number;
  rank: { id: string; en: string };
  podium: 1 | 2 | 3 | 0; // 0 = finalist / non-podium
  level: AwardLevel;
  category: AwardCategory;
  competition: string;
  organizer: string;
  place: string;
};

export const levelLabel: Record<AwardLevel, { id: string; en: string }> = {
  nasional: { id: "Nasional", en: "National" },
  provinsi: { id: "Provinsi", en: "Provincial" },
  kota: { id: "Kota/Kabupaten", en: "City/Regency" },
  universitas: { id: "Universitas", en: "University" },
};

export const categoryLabel: Record<AwardCategory, { id: string; en: string }> = {
  poster: { id: "Poster", en: "Poster" },
  infografis: { id: "Infografis", en: "Infographic" },
  film: { id: "Film Pendek", en: "Short Film" },
  video: { id: "Video Kreatif", en: "Creative Video" },
  esai: { id: "Esai", en: "Essay" },
  olimpiade: { id: "Olimpiade", en: "Olympiad" },
  fotografi: { id: "Fotografi", en: "Photography" },
  desain: { id: "Desain", en: "Design" },
  ideasi: { id: "Ideasi Bisnis", en: "Business Ideation" },
};

const J1 = { id: "Juara 1", en: "1st Place" };
const J2 = { id: "Juara 2", en: "2nd Place" };
const J3 = { id: "Juara 3", en: "3rd Place" };
const SILVER = { id: "Medali Perak", en: "Silver Medal" };
const GF = { id: "Grand Finalis", en: "Grand Finalist" };
const TOP10 = { id: "Top 10 Finalis", en: "Top 10 Finalist" };
const TOP10P = { id: "Top 10 Pilihan Publik", en: "Top 10 Public Choice" };
const SEMI = { id: "Semifinalis", en: "Semifinalist" };
const FAV = { id: "Juara Favorit", en: "Favourite Award" };

export const awards: Award[] = [
  { year: 2026, rank: J1, podium: 1, level: "nasional", category: "poster", competition: "Civil Fest X Poster Competition", organizer: "Jurusan Teknik Sipil Universitas Jambi", place: "Muaro Jambi, Jambi" },
  { year: 2026, rank: J2, podium: 2, level: "nasional", category: "poster", competition: "Sebelas Maret Festival (SEMARFEST) Digital Poster Competition", organizer: "FKIP Universitas Sebelas Maret", place: "Surakarta, Jawa Tengah" },
  { year: 2026, rank: SILVER, podium: 2, level: "nasional", category: "esai", competition: "National Essay Competition (PENA) 2 Bali — Kategori Kesehatan", organizer: "Universitas Dhyana Pura", place: "Denpasar, Bali" },
  { year: 2026, rank: SILVER, podium: 2, level: "nasional", category: "esai", competition: "National Essay Competition (PENA) 2 Bali — Kategori Pendidikan", organizer: "Universitas Dhyana Pura", place: "Denpasar, Bali" },
  { year: 2026, rank: GF, podium: 0, level: "nasional", category: "infografis", competition: "AGRITONIC 1.0 Infographic Competition", organizer: "Fakultas Peternakan Institut Pertanian Bogor", place: "Kabupaten Bogor, Jawa Barat" },
  { year: 2026, rank: GF, podium: 0, level: "nasional", category: "infografis", competition: "Manajemen Festival Infographic Competition", organizer: "Program Studi Manajemen Universitas Jambi", place: "Muaro Jambi, Jambi" },
  { year: 2026, rank: TOP10P, podium: 0, level: "nasional", category: "poster", competition: "Chemical Engineering Fair (CEF) Digital Poster Competition", organizer: "Himpunan Mahasiswa Teknik Kimia Universitas Jambi", place: "Muaro Jambi, Jambi" },
  { year: 2026, rank: TOP10, podium: 0, level: "nasional", category: "poster", competition: "BIOEXPO VIII Poster Competition", organizer: "Himpunan Mahasiswa Biologi Universitas Wiralodra", place: "Indramayu, Jawa Barat" },

  { year: 2025, rank: J1, podium: 1, level: "universitas", category: "desain", competition: "PKKMB Logbook Design Competition", organizer: "Himpunan Mahasiswa Bisnis Digital Universitas Jambi", place: "Muaro Jambi, Jambi" },
  { year: 2025, rank: J2, podium: 2, level: "nasional", category: "poster", competition: "Chemical Engineering Fair (CEF) Poster Competition", organizer: "Himpunan Mahasiswa Teknik Kimia Universitas Jambi", place: "Muaro Jambi, Jambi" },
  { year: 2025, rank: J3, podium: 3, level: "nasional", category: "poster", competition: "Communication Festival (COMFEST) Public Poster Competition", organizer: "FISIP Universitas Muhammadiyah Palangkaraya", place: "Palangkaraya, Kalimantan Tengah" },
  { year: 2025, rank: J3, podium: 3, level: "nasional", category: "poster", competition: "Pekan Berbudaya Poster Competition", organizer: "RKPS Jambi", place: "Kota Jambi, Jambi" },
  { year: 2025, rank: SILVER, podium: 2, level: "nasional", category: "olimpiade", competition: "Olimpiade Ekonomi Nasional", organizer: "Olimnas ID", place: "Daring" },
  { year: 2025, rank: FAV, podium: 0, level: "nasional", category: "poster", competition: "Chemical Engineering Fair (CEF) Poster Competition", organizer: "Himpunan Mahasiswa Teknik Kimia Universitas Jambi", place: "Muaro Jambi, Jambi" },
  { year: 2025, rank: GF, podium: 0, level: "nasional", category: "poster", competition: "YES-C Poster Competition", organizer: "Himpunan Mahasiswa Ekonomi Universitas Negeri Padang", place: "Kota Padang, Sumatra Barat" },
  { year: 2025, rank: SEMI, podium: 0, level: "nasional", category: "ideasi", competition: "BPC Ideation Competition", organizer: "Business School Institut Pertanian Bogor", place: "Kabupaten Bogor, Jawa Barat" },

  { year: 2024, rank: J1, podium: 1, level: "nasional", category: "poster", competition: "KMF STIKESNAS Poster Competition", organizer: "Program Studi D3 Farmasi STIKES Nasional Purwokerto", place: "Purwokerto, Jawa Tengah" },
  { year: 2024, rank: J1, podium: 1, level: "provinsi", category: "video", competition: "UMKM Creative Video Competition", organizer: "UKM TMC Universitas Jambi", place: "Muaro Jambi, Jambi" },
  { year: 2024, rank: J1, podium: 1, level: "kota", category: "film", competition: "FLS2N Film Pendek", organizer: "Dinas Pendidikan Kota Jambi", place: "Kota Jambi, Jambi" },
  { year: 2024, rank: J2, podium: 2, level: "nasional", category: "infografis", competition: "Actual Fair Infographic Competition", organizer: "Himpunan Mahasiswa Aktuaria Universitas Padjadjaran", place: "Sumedang, Jawa Barat" },
  { year: 2024, rank: J2, podium: 2, level: "nasional", category: "poster", competition: "Agroscopes Scientific Poster Competition", organizer: "Himpunan Mahasiswa Agroteknologi Universitas Padjadjaran", place: "Sumedang, Jawa Barat" },
  { year: 2024, rank: J2, podium: 2, level: "nasional", category: "poster", competition: "IMADIKA Funfest Poster Competition", organizer: "Himpunan Mahasiswa Administrasi Pendidikan Universitas Jambi", place: "Muaro Jambi, Jambi" },
  { year: 2024, rank: J2, podium: 2, level: "provinsi", category: "desain", competition: "LKSN Graphic Design Technology", organizer: "Dinas Pendidikan Provinsi Jambi", place: "Jambi" },
  { year: 2024, rank: J2, podium: 2, level: "provinsi", category: "film", competition: "FLS2N Film Pendek", organizer: "Dinas Pendidikan Provinsi Jambi", place: "Jambi" },
  { year: 2024, rank: J2, podium: 2, level: "provinsi", category: "poster", competition: "ASEC Poster Competition", organizer: "KSEI Al-Fatih UIN STS Jambi", place: "Kota Jambi, Jambi" },
  { year: 2024, rank: J2, podium: 2, level: "provinsi", category: "film", competition: "Sutha Voice Film Pendek Competition", organizer: "Cinema Sutha UIN STS Jambi", place: "Kota Jambi, Jambi" },
  { year: 2024, rank: J2, podium: 2, level: "provinsi", category: "fotografi", competition: "Sutha Voice Photography Competition", organizer: "Cinema Sutha UIN STS Jambi", place: "Kota Jambi, Jambi" },
  { year: 2024, rank: J2, podium: 2, level: "provinsi", category: "video", competition: "Putra Content Creator Competition", organizer: "SIT Nurul Ilmi Jambi", place: "Kota Jambi, Jambi" },
  { year: 2024, rank: J3, podium: 3, level: "nasional", category: "video", competition: "Creative Video Competition", organizer: "KSPM FEB Universitas Veteran Bangun Nusantara", place: "Sukoharjo, Jawa Tengah" },
  { year: 2024, rank: J3, podium: 3, level: "nasional", category: "poster", competition: "Creative Poster Competition", organizer: "KSPM FEB Universitas Veteran Bangun Nusantara", place: "Sukoharjo, Jawa Tengah" },
  { year: 2024, rank: J3, podium: 3, level: "kota", category: "poster", competition: "Festival Warna Poster Competition", organizer: "Forum Anak Bumi Sigincai Jambi", place: "Kota Jambi, Jambi" },

  { year: 2023, rank: J1, podium: 1, level: "provinsi", category: "video", competition: "FPN Tourism Vlog Competition", organizer: "RRI Jambi", place: "Kota Jambi, Jambi" },
  { year: 2023, rank: J2, podium: 2, level: "nasional", category: "poster", competition: "The Festachio Poster Competition", organizer: "Himpunan Mahasiswa Akuntansi Universitas Alma Ata", place: "Yogyakarta" },
  { year: 2023, rank: J2, podium: 2, level: "nasional", category: "poster", competition: "Kopmafest Poster Competition", organizer: "UKM Kewirausahaan Universitas Muhammadiyah Purwokerto", place: "Purwokerto, Jawa Tengah" },
  { year: 2023, rank: J3, podium: 3, level: "nasional", category: "poster", competition: "KMF STIKESNAS Poster Competition", organizer: "Program Studi D3 Farmasi STIKES Nasional Purwokerto", place: "Purwokerto, Jawa Tengah" },
];

const firstYear = Math.min(...awards.map((a) => a.year));
const lastYear = Math.max(...awards.map((a) => a.year));

export const awardStats = {
  total: awards.length,
  firstYear,
  yearsActive: lastYear - firstYear + 1,
  firstPlace: awards.filter((a) => a.podium === 1).length,
  podium: awards.filter((a) => a.podium > 0).length,
  national: awards.filter((a) => a.level === "nasional").length,
};
