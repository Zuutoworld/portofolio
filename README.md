# Portofolio Website

Situs portofolio profesional satu halaman — HTML semantik, Tailwind CSS (hasil
build, bukan CDN), dan JavaScript murni. Tanpa framework, tanpa backend, tanpa
dependensi runtime.

**Gaya:** _Editorial Professional_ — dasar navy/slate, satu aksen terakota hangat,
tipografi serif (Newsreader) untuk judul dan Inter untuk teks isi.

**Bahasa:** Bahasa Indonesia.

---

## 1. Menjalankan secara lokal

Tailwind sudah dikompilasi ke `dist/styles.css` dan file itu **ikut disimpan**,
jadi Anda bisa langsung membuka situsnya tanpa build.

```bash
# Opsi A — buka langsung
open index.html

# Opsi B — server lokal (disarankan, sama seperti kondisi produksi)
python3 -m http.server 4173
# lalu buka http://localhost:4173
```

### Mode pengembangan

```bash
npm install          # sekali saja
npm run dev          # Tailwind memantau perubahan (watch)
npm run build        # kompilasi sekali + minify
```

> `dist/styles.css` adalah **file hasil generate**. Jangan diedit manual —
> ubah `src/input.css`, lalu jalankan `npm run build`.

---

## 2. Struktur proyek

```
.
├── index.html              # seluruh halaman (semantik, tanpa perlu JS)
├── CONTENT.md              # ← template isi data Anda
├── src/
│   ├── input.css           # design token (@theme) + komponen CSS
│   └── js/
│       ├── theme.js        # toggle terang/gelap
│       ├── nav.js          # drawer seluler, header, scroll-spy
│       └── reveal.js       # animasi muncul saat digulir
├── assets/
│   ├── favicon.svg
│   ├── cv/                 # taruh CV.pdf di sini (opsional)
│   └── img/
│       ├── profile.svg     # placeholder foto — ganti dengan foto Anda
│       └── og-image.svg    # placeholder kartu sosial
├── dist/
│   └── styles.css          # hasil build (di-commit)
└── package.json
```

---

## 3. Mengubah isi

Semua teks ada di `index.html`. Placeholder ditandai kurung siku, mis.
`[Nama Lengkap Anda]`, dan setiap lokasi punya komentar `<!-- ✏️ GANTI: ... -->`.

Panduan lengkap per bagian ada di **[CONTENT.md](./CONTENT.md)**.

### Mengganti foto profil

1. Simpan foto sebagai WebP, rasio 4:5, **≤ 150 KB** → `assets/img/profile.webp`
2. Ganti blok `<img src="assets/img/profile.svg" …>` di hero dengan `<picture>`
   (contohnya ada di CONTENT.md bagian 8).
3. Jalankan `npm run build`.

### Mengganti gambar OG (kartu saat dibagikan)

Buat PNG/JPG **1200×630 px**, simpan sebagai `assets/img/og-image.png`, lalu
perbarui `og:image` dan `twitter:image` di `<head>`. **SVG tidak didukung**
oleh WhatsApp, Facebook, dan LinkedIn.

---

## 4. Fitur yang sudah ada

| Fitur | Keterangan |
|---|---|
| Tanpa JS pun tetap jalan | Seluruh konten ada di HTML; JS hanya penyempurna |
| Navigasi seluler | Drawer + focus trap + tutup via Escape/backdrop/tautan |
| Scroll-spy | Menu aktif ditandai `aria-current` |
| Tema terang/gelap | Tersimpan di `localStorage`, ikut preferensi sistem, tanpa kedipan saat load |
| Animasi masuk | `IntersectionObserver`, otomatis nonaktif jika `prefers-reduced-motion` |
| Responsif | Diuji 375 → 1920 px, tanpa scroll horizontal |
| Aksesibilitas | Skip link, landmark, satu `<h1>`, semua gambar punya `alt`, target sentuh ≥ 40 px, kontras ≥ 4.5:1 |
| SEO | Meta lengkap, Open Graph, Twitter Card, JSON-LD `Person` |

### Formulir kontak

Situs ini statis, jadi formulir butuh layanan pihak ketiga. Ada blok formulir
**siap pakai yang masih dikomentari** di bagian Kontak (`index.html`):

- **Netlify Forms** — hapus komentar, deploy ke Netlify, selesai.
- **Formspree** — ganti `action` menjadi `https://formspree.io/f/XXXXXXX`.

Selama belum diaktifkan, tombol kontak memakai `mailto:` (berfungsi penuh).

---

## 5. Deploy

Situs ini 100% statis — tidak ada server yang perlu dijalankan.

### GitHub Pages

```bash
git add -A && git commit -m "feat: situs portofolio"
git remote add origin <url-repo>
git push -u origin main
```

Lalu **Settings → Pages → Deploy from branch → `main` / `root`**.
Karena semua path bersifat relatif, situs langsung jalan di sub-path
(`username.github.io/repo/`). Perbarui `canonical` dan `og:url` setelah
domain akhirnya diketahui.

### Netlify

- Drag-and-drop folder proyek ke app.netlify.com, atau
- Hubungkan repo → **Build command:** `npm run build` · **Publish directory:** `.`

### Vercel

Import repo → **Framework preset:** Other · **Build command:** `npm run build` ·
**Output directory:** `.`

---

## 6. Sebelum go-live — daftar periksa

- [ ] Semua placeholder `[ ... ]` sudah diganti (cari `[` di `index.html`)
- [ ] Foto profil sudah diganti, ukuran ≤ 150 KB
- [ ] `og-image.png` 1200×630 sudah dibuat dan `og:image` diperbarui
- [ ] `canonical`, `og:url`, dan `og:twitter` memakai domain asli
- [ ] JSON-LD (`alumniOf`, `worksFor`, `sameAs`) sudah sesuai kenyataan
- [ ] `<time datetime>` di footer diperbarui
- [ ] `npm run build` dijalankan ulang setelah semua perubahan
- [ ] Uji buka dengan JavaScript dimatikan — semua isi tetap terbaca

---

## 7. Catatan teknis

- **Tailwind v4** dengan konfigurasi berbasis CSS (`@theme` di `src/input.css`).
  Tidak ada `tailwind.config.js` — token warna/tipografi didefinisikan langsung
  sebagai CSS custom property sehingga ikut berubah pada mode gelap.
- **Node ≥ 20** diperlukan hanya untuk build, bukan untuk menjalankan situs.
- `dist/styles.css` ≈ 25 KB (minified) dan di-commit agar situs bisa dibuka
  langsung tanpa `npm install`.
