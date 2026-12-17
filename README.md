# Portofolio — Muhammad Rihdo Izwan

Next.js 16 · Tailwind CSS v4 · Motion · Supabase · Formspree
Dark/light mode, bilingual ID/EN, galeri karya dengan lightbox.

---

## 1. Pasang Node.js (sekali saja)

Belum punya Node.js? Unduh versi **LTS** di <https://nodejs.org> lalu pasang seperti aplikasi biasa.
Setelah selesai, buka **PowerShell** dan cek:

```powershell
node -v
npm -v
```

Kalau keluar nomor versi, Node.js sudah siap.

## 2. Jalankan di komputer

Buka PowerShell di folder ini, lalu:

```powershell
npm install
npm run dev
```

Buka <http://localhost:3000>. Setiap kali file diubah, halaman ikut berubah otomatis.

## 3. Ganti isi konten

Semua teks dan daftar ada di `src/data/` — tidak perlu menyentuh kode tampilan.

| File | Isinya |
|---|---|
| `profile.ts` | Nama, email, telepon, bio, tagline, link sosial media |
| `education.ts` | Riwayat pendidikan |
| `experience.ts` | Magang, kerja, kontribusi publik, organisasi |
| `awards.ts` | Daftar penghargaan |
| `works.ts` | Karya desain |
| `projects.ts` | Proyek web |
| `certificates.ts` | Sertifikat |
| `skills.ts` | Keterampilan dan alat kerja |

Tiap teks ditulis dua bahasa: `{ id: "…", en: "…" }`.

### Gambar

| Taruh di | Ukuran | Format |
|---|---|---|
| `public/works/` | 1600 × 2000 px (4:5) | JPG, 300–400 KB |
| `public/certificates/` | lebar maks 1200 px | JPG, 150–250 KB |
| `public/rihdo.jpg` | foto profil | JPG |
| `public/cv-muhammad-rihdo-izwan.pdf` | CV | PDF |

Gambar bertanda `placeholder: true` adalah contoh sementara. Hapus barisnya setelah karya asli masuk.

## 4. Nyalakan buku tamu (Supabase)

1. Buat project gratis di <https://supabase.com>.
2. Buka **SQL Editor**, tempel isi `supabase-setup.sql`, jalankan.
3. Buka **Project Settings → API**, salin **Project URL** dan **anon public key**.
4. Salin `env-contoh.txt` jadi `.env.local`, isi kedua nilai itu.
5. Jalankan ulang `npm run dev`.

Sebelum diisi, buku tamu tampil tapi nonaktif — situs tetap jalan normal.

## 5. Nyalakan form kontak (Formspree)

1. Daftar di <https://formspree.io>, buat form baru.
2. Salin ID dari endpoint (`https://formspree.io/f/<ID>`).
3. Isi `NEXT_PUBLIC_FORMSPREE_ID` di `.env.local`.

## 6. Deploy ke Vercel

1. Push folder ini ke GitHub.
2. Buka <https://vercel.com>, **Add New → Project**, pilih repo-nya.
3. Di **Environment Variables**, masukkan tiga variabel dari `.env.local`.
4. **Deploy**.

Setiap `git push` berikutnya otomatis memperbarui situs.

## Warna

Didefinisikan sebagai CSS variable di `src/app/globals.css` — ubah di satu tempat,
seluruh situs ikut berubah.

| Peran | Gelap | Terang |
|---|---|---|
| Latar | `#000000` | `#ffffff` |
| Latar naik | `#071735` (navy) | `#f1f5fa` |
| Aksen / spark | `#4fe4ff` (neon biru) | `#00a8d6` |
| Sorotan | `#ffd60a` (kuning) | `#ffd60a` |
