# CONTENT.md — Isi Data Portofolio Anda

Situs ini sengaja dibangun dengan **placeholder** karena data asli Anda belum
tersedia. File ini adalah satu-satunya tempat yang perlu Anda lengkapi.

> **Aturan penting:** saya tidak mengarang institusi, gelar, perusahaan, tanggal,
> atau angka. Semua isi harus berasal dari Anda.

## Cara mengisi

Ada dua pilihan:

**A. Cepat — cari & ganti di `index.html`**
Setiap placeholder memakai tanda kurung siku, mis. `[Nama Lengkap Anda]`.
Buka `index.html` di editor, lalu ganti satu per satu. Setiap lokasi sudah
ditandai komentar `<!-- ✏️ GANTI: ... -->`.

**B. Lengkapi file ini dulu**
Isi tabel di bawah, lalu kirimkan kembali ke saya agar saya terapkan sekaligus.

---

## 1. Identitas & Hero

| Field | Nilai Anda | Muncul di |
|---|---|---|
| Nama lengkap | `[Nama Lengkap Anda]` | Hero `h1`, footer, `<title>`, JSON-LD |
| Nama singkat (header) | `[Nama Singkat]` | Header kiri |
| Inisial (2 huruf) | `NL` | Logo bulat di header + favicon |
| Jabatan profesional | `[Jabatan Profesional]` | Hero, footer, `<title>`, JSON-LD |
| Kota / domisili | `[Kota, Indonesia]` | Eyebrow hero |
| Tagline (1–2 kalimat) | — | Hero paragraf |
| Status saat ini | `[Status — mis. Terbuka untuk peluang]` | Badge di bawah foto |
| Foto profil | lihat bagian 8 | Hero `img` |
| CV (opsional) | lihat bagian 8 | Tombol "Unduh CV" (masih dikomentari) |

## 2. Angka kunci (3 kartu di bawah tombol hero)

| Field | Nilai Anda |
|---|---|
| Tahun pengalaman | `[X]` |
| Jumlah proyek | `[XX]` |
| Jumlah sertifikasi | `[X]` |

## 3. Tentang (2–3 paragraf)

1. **Paragraf 1 — siapa Anda:** bidang keahlian, peran, industri, durasi pengalaman.
2. **Paragraf 2 — cara kerja Anda:** metodologi, spesialisasi, hasil yang berulang.
3. **Paragraf 3 — tujuan ke depan:** jenis peran/kolaborasi yang Anda cari.

Tiga poin di bawah paragraf (sudah ada, tinggal diedit):

- Lokasi / domisili
- Preferensi kerja (onsite / hybrid / remote)
- Bahasa yang dikuasai

## 4. Pendidikan (urut dari terbaru)

| Jenjang | Tahun | Program Studi / Jurusan | Institusi | Kota | Catatan (IPK, skripsi, beasiswa) |
|---|---|---|---|---|---|
| S1 / D4 | 2016–2020 | `[Nama Program Studi]` | `[Nama Universitas]` | `[Kota]` | `IPK [X.XX] / 4.00` |
| SMA / SMK | 2013–2016 | `[Jurusan]` | `[Nama Sekolah]` | `[Kota]` | `[prestasi]` |
| SMP | 2010–2013 | — | `[Nama Sekolah]` | `[Kota]` | — |
| SD | 2004–2010 | — | `[Nama Sekolah]` | `[Kota]` | — |

## 5. Karier (urut dari terbaru)

Salin blok ini untuk setiap posisi:

| Field | Nilai |
|---|---|
| Periode | `2023 — Sekarang` |
| Jabatan | `[Jabatan]` |
| Perusahaan | `[Nama Perusahaan]` |
| Lokasi / mode kerja | `[Kota]` / Remote |
| Pencapaian 1 (dengan angka) | — |
| Pencapaian 2 | — |
| Pencapaian 3 | — |

> Saran: tulis pencapaian sebagai **hasil + angka**, bukan daftar tugas.

## 6. Pengalaman & Proyek (3–6 kartu)

| Kategori | Nama proyek/kegiatan | Peran | Tahun | Deskripsi (masalah → pendekatan → hasil) | Tag |
|---|---|---|---|---|---|
| `[Kategori]` | `[Nama Proyek]` | `[Peran]` | 2024 | — | `[Teknologi]`, `[Metode]` |

## 7. Keahlian (4 kelompok)

| Kelompok | Isi |
|---|---|
| Keahlian Teknis | `[Keahlian 1]`, `[Keahlian 2]`, `[Keahlian 3]` |
| Perangkat & Tools | `[Alat 1]`, `[Alat 2]`, `[Alat 3]` |
| Analisis & Manajemen | `[Keahlian 1]`, `[Keahlian 2]` |
| Soft Skills | `[Soft skill 1]`, `[Soft skill 2]`, `[Soft skill 3]` |

## 8. Aset yang perlu Anda siapkan

| Aset | Lokasi tujuan | Spesifikasi |
|---|---|---|
| **Foto profil** | `assets/img/profile.webp` | Wajah jelas, rasio 4:5, sisi terpanjang ≥ 1000px, **≤ 150 KB** |
| Fallback foto | `assets/img/profile.jpg` | Format lama untuk browser tanpa WebP (opsional) |
| **CV PDF** | `assets/cv/CV.pdf` | Setelah file ada, hapus komentar tombol "Unduh CV" di `index.html` |
| Gambar OG | `assets/img/og-image.png` | **1200×630 px, PNG/JPG** — SVG tidak didukung WhatsApp/Facebook/LinkedIn |

Setelah menaruh foto, ubah blok `img` di hero menjadi:

```html
<picture>
  <source srcset="assets/img/profile.webp" type="image/webp" />
  <img
    src="assets/img/profile.jpg"
    alt="Foto profil [Nama Lengkap]"
    width="800"
    height="1000"
    fetchpriority="high"
    decoding="async"
    class="h-auto w-full object-cover"
  />
</picture>
```

## 9. Kontak & Media Sosial

| Field | Nilai | Dipakai di |
|---|---|---|
| Email | `email@contoh.com` | Tombol kontak, drawer, JSON-LD |
| WhatsApp | `6281234567890` (format internasional, tanpa `+`) | `https://wa.me/<nomor>` |
| LinkedIn | `username` | `https://www.linkedin.com/in/<username>` |
| GitHub | `username` | `https://github.com/<username>` |
| Domain | `contoh-domain.com` | `<link rel="canonical">`, `og:url`, JSON-LD |

## 10. Setelah semua terisi — cek sendiri

- [ ] Tidak ada lagi tanda `[ ... ]` di halaman (cari `[` di `index.html`)
- [ ] Nama di `<title>`, `og:title`, dan JSON-LD sudah sama
- [ ] Semua tautan sosial sudah dibuka dan mengarah ke profil yang benar
- [ ] `<time datetime="YYYY-MM-DD">` di footer diperbarui ke tanggal hari ini
- [ ] Foto profil sudah diganti (bukan lagi monogram "NL")
- [ ] `npm run build` dijalankan ulang
