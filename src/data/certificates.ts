/**
 * SERTIFIKAT
 * Taruh file di: public/certificates/
 * JPG, lebar maks 1200 px, 150-250 KB per file.
 */
export type CertCategory = "kompetensi" | "lomba" | "webinar" | "pelatihan" | "organisasi";

export type Certificate = {
  title: string;
  issuer: string;
  year: number;
  category: CertCategory;
  image: string;
  placeholder?: boolean;
};

export const certCategoryLabel: Record<CertCategory, { id: string; en: string }> = {
  kompetensi: { id: "Sertifikasi Kompetensi", en: "Competency Certification" },
  lomba: { id: "Lomba", en: "Competition" },
  webinar: { id: "Webinar & Workshop", en: "Webinar & Workshop" },
  pelatihan: { id: "Pelatihan", en: "Training" },
  organisasi: { id: "Organisasi", en: "Organisation" },
};

export const certificates: Certificate[] = Array.from({ length: 9 }, (_, i) => ({
  title: `Nama Sertifikat ${i + 1}`,
  issuer: "Nama Penyelenggara",
  year: 2026 - (i % 3),
  category: (["lomba", "webinar", "pelatihan", "kompetensi", "organisasi"] as CertCategory[])[i % 5],
  image: `/certificates/placeholder-${(i % 3) + 1}.jpg`,
  placeholder: true,
}));
