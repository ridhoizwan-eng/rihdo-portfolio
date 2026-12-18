export type ExperienceGroup = {
  key: string;
  label: { id: string; en: string };
  items: ExperienceItem[];
};

export type ExperienceItem = {
  org: string;
  role: { id: string; en: string };
  period: { id: string; en: string };
  place: string;
  mode: { id: string; en: string };
  logo?: string;
  points: { id: string[]; en: string[] };
};

export const experience: ExperienceGroup[] = [
  {
    key: "internship",
    label: { id: "Magang", en: "Internship" },
    items: [
      {
        org: "Creshome Official",
        logo: "/logos/creshome.webp",
        role: { id: "Tim Desainer Media Sosial", en: "Social Media Design Team" },
        period: { id: "Februari 2026 — Sekarang", en: "February 2026 — Present" },
        place: "Medan, Sumatra Utara",
        mode: { id: "Remote", en: "Remote" },
        points: {
          id: [
            "Mendesain konten media sosial sesuai identitas visual brand",
            "Membuat materi promosi digital untuk menaikkan engagement audiens",
            "Menyesuaikan desain dengan kebutuhan campaign dan target pasar",
            "Berkolaborasi dengan tim mengembangkan konsep konten kreatif",
          ],
          en: [
            "Designed social media content aligned with the brand's visual identity",
            "Produced digital promotional material to lift audience engagement",
            "Adapted designs to campaign needs and target market",
            "Developed creative content concepts with the team",
          ],
        },
      },
      {
        org: "Rocky Production House",
        role: { id: "Operator Desain Grafis", en: "Graphic Design Operator" },
        period: { id: "September 2024 — Februari 2025", en: "September 2024 — February 2025" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Di kantor", en: "On-site" },
        points: {
          id: [
            "Mendesain media promosi digital dan cetak sesuai kebutuhan klien",
            "Membuat poster, banner, dan konten visual dengan software desain",
            "Mendampingi proses produksi desain sampai siap publikasi",
            "Berkolaborasi dengan tim kreatif mengembangkan konsep visual",
          ],
          en: [
            "Designed digital and print promotional media to client brief",
            "Produced posters, banners, and visual content in design software",
            "Carried designs through production to publication-ready files",
            "Developed visual concepts with the creative team",
          ],
        },
      },
    ],
  },
  {
    key: "work",
    label: { id: "Pengalaman Kerja", en: "Work Experience" },
    items: [
      {
        org: "Elok Printing",
        logo: "/logos/elok.webp",
        role: { id: "Freelance Desain & Marketing", en: "Freelance Design & Marketing" },
        period: { id: "November 2025 — Sekarang", en: "November 2025 — Present" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Hybrid", en: "Hybrid" },
        points: {
          id: [
            "Menjalankan promosi digital dan pemasaran jasa percetakan",
            "Mendesain media promosi online maupun offline",
            "Membuat konten visual untuk menaikkan daya tarik pemasaran",
            "Berkontribusi pada strategi branding usaha",
          ],
          en: [
            "Ran digital promotion and marketing for the print service",
            "Designed online and offline promotional media",
            "Created visual content to strengthen marketing appeal",
            "Contributed to the business branding strategy",
          ],
        },
      },
      {
        org: "Elok Printing",
        logo: "/logos/elok.webp",
        role: { id: "Operator Desain Grafis", en: "Graphic Design Operator" },
        period: { id: "April 2025 — Agustus 2025", en: "April 2025 — August 2025" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Di kantor", en: "On-site" },
        points: {
          id: [
            "Membuat desain banner, spanduk, brosur, dan kebutuhan percetakan lain",
            "Menyesuaikan desain dengan permintaan dan identitas visual pelanggan",
            "Menyiapkan file desain agar siap cetak dengan hasil optimal",
            "Melayani konsultasi desain pelanggan secara langsung",
          ],
          en: [
            "Produced banners, signage, brochures, and other print collateral",
            "Matched designs to each customer's request and visual identity",
            "Prepared print-ready files for optimal output",
            "Handled design consultations with customers directly",
          ],
        },
      },
      {
        org: "Raules Cafe & Restaurant",
        role: { id: "Freelance Admin Media Sosial", en: "Freelance Social Media Admin" },
        period: { id: "Mei 2025 — Juli 2025", en: "May 2025 — July 2025" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Remote", en: "Remote" },
        points: {
          id: [
            "Membuat konten media sosial untuk engagement dan branding",
            "Mendesain feed promosi dan materi visual pemasaran digital",
            "Membantu pengelolaan strategi konten media sosial kafe",
            "Menyesuaikan desain dengan target audiens dan tren digital",
          ],
          en: [
            "Created social content for engagement and branding",
            "Designed promotional feeds and digital marketing visuals",
            "Helped manage the cafe's social content strategy",
            "Tuned designs to the target audience and digital trends",
          ],
        },
      },
      {
        org: "Kubivent.id",
        role: { id: "Freelance Desainer Grafis", en: "Freelance Graphic Designer" },
        period: { id: "Mei 2025", en: "May 2025" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Remote", en: "Remote" },
        points: {
          id: [
            "Mendesain kebutuhan visual untuk event dan promosi digital",
            "Membuat desain kreatif sesuai brief klien",
            "Mengembangkan konsep visual yang komunikatif",
          ],
          en: [
            "Designed visuals for events and digital promotion",
            "Produced creative work to client brief",
            "Developed communicative visual concepts",
          ],
        },
      },
    ],
  },
  {
    key: "public",
    label: { id: "Kontribusi Publik", en: "Public Contribution" },
    items: [
      {
        org: "RRI Jambi",
        role: { id: "Narasumber — \"Volunteer Pendidikan Jalanan\"", en: "Guest Speaker — \"Street Education Volunteer\"" },
        period: { id: "Desember 2024", en: "December 2024" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Siaran radio", en: "Radio broadcast" },
        points: {
          id: [
            "Membahas kegiatan sosial dan kontribusi pendidikan jalanan",
            "Berbagi pengalaman kegiatan volunteer dan kepemudaan",
          ],
          en: [
            "Discussed social work and street education contributions",
            "Shared experience in volunteering and youth movements",
          ],
        },
      },
      {
        org: "RKPS Jambi",
        role: { id: "Sekretaris — Volunteer Proyek Sosial Pendidikan Anak Jalanan", en: "Secretary — Street Children Education Social Project" },
        period: { id: "Desember 2024", en: "December 2024" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Lapangan", en: "Field" },
        points: {
          id: [
            "Mengelola administrasi kegiatan sosial dan volunteer",
            "Membantu koordinasi kegiatan pendidikan anak jalanan",
            "Menyusun laporan dan dokumentasi kegiatan",
          ],
          en: [
            "Managed administration for social and volunteer activities",
            "Coordinated street children education sessions",
            "Compiled activity reports and documentation",
          ],
        },
      },
      {
        org: "TVRI Jambi",
        role: { id: "Narasumber — Program \"Multimedia Bertalenta\"", en: "Guest Speaker — \"Multimedia Bertalenta\" Programme" },
        period: { id: "April 2024", en: "April 2024" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Siaran televisi", en: "Television broadcast" },
        points: {
          id: [
            "Menjadi narasumber soal kreativitas dan pengembangan multimedia",
            "Berbagi pengalaman di bidang film dan media kreatif",
          ],
          en: [
            "Spoke on creativity and multimedia development",
            "Shared experience in film and creative media",
          ],
        },
      },
    ],
  },
  {
    key: "org",
    label: { id: "Organisasi", en: "Organisation" },
    items: [
      {
        org: "UKM EXIST Universitas Jambi",
        logo: "/logos/exist.webp",
        role: { id: "Anggota Divisi Hubungan Masyarakat", en: "Public Relations Division Member" },
        period: { id: "Sekarang", en: "Present" },
        place: "Muaro Jambi, Jambi",
        mode: { id: "Kampus", en: "Campus" },
        points: {
          id: [
            "Mempublikasikan kegiatan organisasi lewat media sosial",
            "Menyebarkan informasi program kerja ke mahasiswa dan anggota",
            "Mendukung komunikasi internal antar divisi",
            "Meningkatkan citra organisasi lewat media kreatif",
          ],
          en: [
            "Published organisation activities across social media",
            "Distributed programme information to students and members",
            "Supported internal communication between divisions",
            "Strengthened the organisation's image through creative media",
          ],
        },
      },
      {
        org: "Ekstrakurikuler DKV SMK Negeri 1 Jambi",
        logo: "/logos/smkn1.webp",
        role: { id: "Ketua Ekstrakurikuler", en: "Club President" },
        period: { id: "2023 — 2024", en: "2023 — 2024" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Sekolah", en: "School" },
        points: {
          id: [
            "Memimpin kegiatan ekstrakurikuler Desain Komunikasi Visual",
            "Menyusun program kerja dan pengembangan kreativitas anggota",
            "Membimbing anggota dalam proses desain dan pengembangan karya",
            "Mendorong anggota mengikuti lomba desain regional dan nasional",
          ],
          en: [
            "Led the Visual Communication Design extracurricular club",
            "Set the work programme and members' creative development",
            "Mentored members through design and portfolio work",
            "Pushed members into regional and national design competitions",
          ],
        },
      },
      {
        org: "OSIS SMK Negeri 1 Jambi",
        logo: "/logos/smkn1.webp",
        role: { id: "Kepala Bidang Media Kreatif", en: "Head of Creative Media" },
        period: { id: "2023 — 2024", en: "2023 — 2024" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Sekolah", en: "School" },
        points: {
          id: [
            "Memimpin tim media kreatif membuat konten visual organisasi",
            "Mendesain poster, banner, dan publikasi kegiatan sekolah",
            "Mengelola media sosial organisasi agar aktif dan informatif",
            "Mengembangkan konsep kreatif untuk branding dan promosi",
          ],
          en: [
            "Led the creative media team on the organisation's visual content",
            "Designed posters, banners, and school activity publications",
            "Kept the organisation's social media active and informative",
            "Developed creative concepts for branding and promotion",
          ],
        },
      },
      {
        org: "OSIS SMK Negeri 1 Jambi",
        logo: "/logos/smkn1.webp",
        role: { id: "Wakil Kepala Sekbid Hubungan Masyarakat", en: "Deputy Head of Public Relations" },
        period: { id: "2022 — 2023", en: "2022 — 2023" },
        place: "Kota Jambi, Jambi",
        mode: { id: "Sekolah", en: "School" },
        points: {
          id: [
            "Mengoordinasikan komunikasi internal dan eksternal organisasi",
            "Menyusun publikasi kegiatan sekolah lewat media sosial dan poster",
            "Menjalin kerja sama dengan organisasi dan pihak sekolah",
            "Menyebarkan informasi kegiatan kepada siswa dan anggota",
          ],
          en: [
            "Coordinated internal and external communication",
            "Published school activities through social media and posters",
            "Built cooperation with other organisations and the school",
            "Distributed activity information to students and members",
          ],
        },
      },
    ],
  },
];
