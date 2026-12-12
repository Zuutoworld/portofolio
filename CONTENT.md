# CONTENT.md — Isi Situs Saat Ini

Situs sudah terisi dengan data asli. File ini adalah **catatan sumber data**:
apa yang terpasang, di mana letaknya di `index.html`, dan apa yang masih perlu
keputusan Anda.

Semua teks ada di `index.html`; tidak ada file data terpisah. Setiap bagian
ditandai komentar `<!-- ═══ NAMA BAGIAN ═══ -->`.

---

## 1. Identitas & Hero

| Field | Nilai terpasang | Lokasi |
|---|---|---|
| Nama lengkap | Muhamad Nur Hidayat | `h1#hero-title`, footer, `<title>`, JSON-LD |
| Nama singkat | Sahrul | Logo header (`Sahrul Portofolio`) |
| Jabatan | Network Operations Center & Frontend Developer & UI/UX Designer | Hero, `og:title`, JSON-LD, footer |
| Domisili | Jakarta, Indonesia | Eyebrow hero, butir Tentang |
| Status | Terbuka untuk Freelance | Badge di bawah foto |
| Foto profil | `assets/img/me.jpeg` (1056×1408, 207 KB) | Hero `<img>` |
| CV | `assets/cv/CV_Muhamad_Nur_Hidayat.pdf` (476 KB) | Tombol "Unduh CV" |

## 2. Angka kunci (3 kartu di bawah tombol hero)

| Field | Nilai |
|---|---|
| Pengalaman | 4 — tahun bekerja |
| Proyek | 7 — terselesaikan |
| Sertifikasi | 2 — profesional |

## 3. Tentang

Tiga paragraf ringkasan (jaringan komputer, pengembangan web, hardware, UI/UX)
+ dua butir: `Jakarta, Indonesia` dan `Bahasa: Indonesia, Inggris`.

## 4. Pendidikan

| Jenjang | Tahun | Institusi | Jurusan |
|---|---|---|---|
| SMK | 2019–2022 | SMK Negeri 1 Jakarta · Jakarta | Rekayasa Perangkat Lunak |
| SMP | 2016–2019 | SMP Negeri 1 Bangil | — |
| SD | 2009–2015 | SDN Kalirejo 1 | — |

## 5. Karier

| Periode | Posisi | Perusahaan | Durasi |
|---|---|---|---|
| 2023 — Sekarang | Senior Staff | PT Indomarco Prismatama · Jakarta | 3 tahun |
| 10 Nov 2021 — 7 Agu 2024 | Freelancer | Jakarta Pro Design · Jakarta | 3 tahun |
| 12 Jan 2021 — 12 Mei 2021 | Internship | PT Solcoat IndoJaya · Jakarta | 4 bulan |

## 6. Pengalaman & Proyek

| Proyek | Tahun | Teknologi |
|---|---|---|
| Website monitoring Device Online/Offline Toko | 2025 | GoLang, PostgreSQL, HTML, TailwindCSS, JS |
| Akses CCTV Toko Indomaret melalui Website | 2026 | HTML, TailwindCSS, JS |
| Money Management (PWA) | 2026 | HTML, CSS, JSON, Vercel |

## 7. Sertifikasi

| Sertifikat | Kualifikasi | Lembaga | Tanggal | Nomor |
|---|---|---|---|---|
| Pemrograman Komputer | KKNI Level II — Rekayasa Perangkat Lunak | LSP SMK Negeri 2 Jakarta | 15 Juni 2022 | 62010 3514 2 0002349 |
| Computer Technical Support | Pemeliharaan dan Perbaikan Komputer | LSP Tenaga Kerja DKI Jakarta | 25 November 2022 | 72500 4131 0 0018146 |

Keduanya **Sertifikat Kompetensi BNSP** dan tercantum di halaman 3–4 berkas CV.
Masa berlaku masing-masing 3 tahun, jadi keduanya sudah lewat masa berlaku
(jatuh tempo 2025). Kalau ada sertifikat baru, tambahkan kartu di bagian
`id="sertifikasi"`.

## 8. Keahlian

| Kelompok | Isi |
|---|---|
| Keahlian Teknis | Pemrograman Web & Aplikasi, Jaringan Komputer, Hardware & Troubleshooting |
| Perangkat & Tools | Visual Studio Code, Antigravity, Winbox |
| Analisis & Manajemen | Menganalisa masalah dan mencari solusi, Membuat pekerjaan lebih cepat dan efisien |
| Soft Skills | Public Speaking, Bahasa Inggris |

## 9. Aset

| Aset | Lokasi | Spesifikasi |
|---|---|---|
| Foto profil | `assets/img/me.jpeg` | 1056×1408, 207 KB |
| Kartu sosial | `assets/img/og-image.png` | 1200×630, PNG |
| CV | `assets/cv/CV_Muhamad_Nur_Hidayat.pdf` | 4 halaman (2 halaman CV + 2 lembar sertifikat), 476 KB |
| Favicon | `assets/favicon.svg` | — |

## 10. Kontak & Media Sosial

| Field | Nilai |
|---|---|
| Email | `sahrulbasyid1111@gmail.com` |
| WhatsApp | `6287763717321` (`https://wa.me/6287763717321`) |
| LinkedIn | `muhamad-nur-hidayat-146363243` |
| GitHub | `Zuutoworld` |
| Domain | belum ada — `canonical` & `og:url` sengaja dihapus |

---

## Sudah diputuskan

1. **Tahun pendidikan** — SD 2009–2015, SMP 2016–2019, SMK 2019–2022
   (masing-masing 6/3/3 tahun, bersambung).
2. **Pindah kota antar jenjang** — memang begitu, dibiarkan.
3. **"7 proyek"** di kartu hero — dibiarkan meski kartu Pengalaman hanya 3.
4. **"2 sertifikasi"** — sudah cocok dengan bagian Sertifikasi (2 kartu BNSP).
5. **"Money Management APK"** — judul diganti menjadi "Money Management".

## Masih perlu keputusan Anda

1. **Jabatan berbeda antar bagian.** Hero: NOC & Frontend Developer & UI/UX
   Designer. Karier: Senior Staff. CV: IT Support & Entry Data Processing.
2. **Nama sekolah vs lembaga sertifikat.** Pendidikan menulis **SMK Negeri 1
   Jakarta**, sedangkan sertifikat 2022 diterbitkan **LSP SMK Negeri 2
   Jakarta**. Pastikan keduanya memang benar.
