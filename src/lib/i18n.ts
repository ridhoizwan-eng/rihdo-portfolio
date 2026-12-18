export type Lang = "id" | "en";

export type Localized = { id: string; en: string };
export type LocalizedList = { id: string[]; en: string[] };

export const t = {
  nav: {
    home: { id: "Beranda", en: "Home" },
    about: { id: "Tentang", en: "About" },
    work: { id: "Karya", en: "Work" },
    awards: { id: "Penghargaan", en: "Awards" },
    contact: { id: "Kontak", en: "Contact" },
  },
  intro: {
    welcomeTop: { id: "WELCOME TO MY", en: "WELCOME TO MY" },
    welcomeBottom: { id: "PORTOFOLIO", en: "PORTFOLIO" },
  },
  hero: {
    greeting: { id: "Hi, saya", en: "Hi, I'm" },
    photoHint: { id: "Arahkan kursor ke foto", en: "Hover over the photo" },
    photoHintTouch: { id: "Ketuk foto untuk menukar", en: "Tap the photo to swap" },
    available: { id: "Terbuka untuk proyek desain", en: "Open for design work" },
    scroll: { id: "Gulir", en: "Scroll" },
    viewWork: { id: "Lihat karya", en: "View work" },
    downloadCv: { id: "Unduh CV", en: "Download CV" },
  },
  about: {
    heading: { id: "Tentang saya", en: "About me" },
    education: { id: "Pendidikan", en: "Education" },
    experience: { id: "Pengalaman", en: "Experience" },
    skills: { id: "Keterampilan", en: "Skills" },
    hardSkills: { id: "Keterampilan teknis", en: "Hard skills" },
    softSkills: { id: "Keterampilan personal", en: "Soft skills" },
    tools: { id: "Alat kerja", en: "Tools" },
  },
  stats: {
    awards: { id: "Penghargaan", en: "Awards" },
    firstPlace: { id: "Juara pertama", en: "First places" },
    national: { id: "Tingkat nasional", en: "National level" },
    years: { id: "Tahun berkarya", en: "Years designing" },
  },
  gallery: {
    heading: { id: "Karya & proyek", en: "Work & projects" },
    lead: {
      id: "Poster, infografis, konten sosial, dan proyek web yang saya kerjakan.",
      en: "Posters, infographics, social content, and web projects I have worked on.",
    },
    tabs: {
      works: { id: "Karya Desain", en: "Design Work" },
      projects: { id: "Proyek Web", en: "Web Projects" },
      certificates: { id: "Sertifikat", en: "Certificates" },
      awards: { id: "Penghargaan", en: "Awards" },
    },
    all: { id: "Semua", en: "All" },
    showAll: { id: "Lihat semua", en: "Show all" },
    showLess: { id: "Tampilkan lebih sedikit", en: "Show less" },
    liveDemo: { id: "Buka situs", en: "Open site" },
    repo: { id: "Kode sumber", en: "Source code" },
    empty: { id: "Belum ada yang ditampilkan di sini.", en: "Nothing here yet." },
    placeholderNote: {
      id: "Contoh sementara — ganti dengan karya asli di folder public/works.",
      en: "Temporary sample — replace with real work in public/works.",
    },
    close: { id: "Tutup", en: "Close" },
    prev: { id: "Sebelumnya", en: "Previous" },
    next: { id: "Berikutnya", en: "Next" },
  },
  awards: {
    filterLevel: { id: "Tingkat", en: "Level" },
    filterCategory: { id: "Bidang", en: "Field" },
    count: { id: "penghargaan", en: "awards" },
  },
  moments: {
    eyebrow: { id: "Di balik karya", en: "Behind the work" },
    heading: { id: "Ruang, panggung, dan orang-orangnya.", en: "Rooms, stages, and the people in them." },
    outro: { id: "Lalu, mari bicara.", en: "Now, let's talk." },
  },
  contact: {
    heading: { id: "Mari bekerja sama", en: "Let's work together" },
    lead: {
      id: "Butuh poster, infografis, atau pengelolaan konten? Hubungi saya langsung lewat jalur di bawah.",
      en: "Need a poster, an infographic, or content handled? Reach me directly through any of these.",
    },
    name: { id: "Nama", en: "Name" },
    email: { id: "Email", en: "Email" },
    message: { id: "Pesan", en: "Message" },
    send: { id: "Kirim pesan", en: "Send message" },
    sending: { id: "Mengirim…", en: "Sending…" },
    sent: { id: "Pesan terkirim. Terima kasih!", en: "Message sent. Thank you!" },
    failed: { id: "Pesan gagal terkirim. Coba lagi atau hubungi lewat email.", en: "Message failed to send. Try again or reach me by email." },
    notConfigured: { id: "Form belum terhubung. Isi NEXT_PUBLIC_FORMSPREE_ID di .env.local.", en: "Form not connected yet. Set NEXT_PUBLIC_FORMSPREE_ID in .env.local." },
    findMe: { id: "Temukan saya", en: "Find me" },
    basedIn: { id: "Berbasis di", en: "Based in" },
    closing: {
      id: "Balasan biasanya dalam 24 jam.",
      en: "I usually reply within 24 hours.",
    },
  },
  comments: {
    heading: { id: "Buku tamu", en: "Guestbook" },
    lead: { id: "Tinggalkan pesan, kesan, atau masukan untuk karya saya.", en: "Leave a message, an impression, or feedback on my work." },
    name: { id: "Nama", en: "Name" },
    body: { id: "Komentar", en: "Comment" },
    submit: { id: "Kirim komentar", en: "Post comment" },
    submitting: { id: "Mengirim…", en: "Posting…" },
    count: { id: "Komentar", en: "Comments" },
    emptyState: { id: "Belum ada komentar. Jadilah yang pertama.", en: "No comments yet. Be the first." },
    notConfigured: {
      id: "Buku tamu belum terhubung ke database. Isi kunci Supabase di .env.local untuk mengaktifkannya.",
      en: "The guestbook isn't connected to a database yet. Add your Supabase keys in .env.local to enable it.",
    },
    failed: { id: "Komentar gagal dikirim.", en: "Comment failed to post." },
  },
  footer: {
    rights: { id: "Hak cipta dilindungi.", en: "All rights reserved." },
    builtWith: { id: "Dibangun dengan Next.js", en: "Built with Next.js" },
    backToTop: { id: "Kembali ke atas", en: "Back to top" },
  },
  a11y: {
    toggleTheme: { id: "Ganti mode terang/gelap", en: "Toggle light/dark mode" },
    toggleLang: { id: "Ganti bahasa", en: "Switch language" },
    openMenu: { id: "Buka menu", en: "Open menu" },
    closeMenu: { id: "Tutup menu", en: "Close menu" },
  },
} as const;

export function pick<T extends { id: unknown; en: unknown }>(value: T, lang: Lang): T[Lang] {
  return value[lang];
}
