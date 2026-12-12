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
│   ├── cv/
│   │   └── CV_Muhamad_Nur_Hidayat.pdf
│   └── img/
│       ├── me.jpeg         # foto profil (1056×1408)
│       └── og-image.png    # kartu sosial 1200×630
├── dist/
│   └── styles.css          # hasil build (di-commit)
└── package.json
```

---

## 3. Mengubah isi

Semua teks ada di `index.html` — tidak ada file data terpisah. Setiap bagian
ditandai komentar `<!-- ═══ NAMA BAGIAN ═══ -->`.

Panduan lengkap per bagian ada di **[CONTENT.md](./CONTENT.md)**.

### Mengganti foto profil

1. Simpan foto dengan rasio **3:4**, lebar ≥ 1000 px, **≤ 250 KB** →
   `assets/img/me.jpeg`.
2. Perbarui `src`, `alt`, `width`, dan `height` pada `<img>` di bagian hero
   supaya tidak ada pergeseran tata letak saat gambar dimuat.
3. Jalankan `npm run build`.

### Mengganti gambar OG (kartu saat dibagikan)

`assets/img/og-image.png` (1200×630) sudah dibuat dan sudah dirujuk oleh
`og:image` serta `twitter:image`. Kalau foto atau jabatan berubah, buat ulang
gambar **1200×630 px** di Canva/Figma lalu timpa file yang sama.

**SVG tidak didukung** oleh WhatsApp, Facebook, dan LinkedIn — jangan kembali
ke format SVG.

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
(`username.github.io/repo/`).

### Netlify

`netlify.toml` sudah ada, jadi build command (`npm run build`) dan publish
directory (`.`) terisi otomatis — cukup **Add new project → Import from Git**
lalu pilih repo. Setiap `git push` ke `main` akan otomatis deploy ulang.

Alternatif tanpa repo: `npx netlify-cli deploy --dir=. --prod` setelah
`npx netlify-cli login`.

### Vercel

Import repo → **Framework preset:** Other · **Build command:** `npm run build` ·
**Output directory:** `.`

### Memakai domain `.my.id`

`.my.id` hanya nama domain; tempat menaruh filenya tetap hosting di atas.
Urutannya:

1. **Beli domain** di registrar/reseller berlisensi PANDI — misalnya Rumahweb,
   Domainesia, IDCloudHost, atau Niagahoster. Harga promo tahun pertama
   biasanya Rp10–15 ribu, lalu normal di tahun berikutnya.
2. **Deploy situs** ke Netlify / Vercel / Cloudflare Pages / GitHub Pages
   (bagian di atas).
3. **Sambungkan domain** di dashboard hosting → *Add custom domain* →
   masukkan `namadomain.my.id`.
4. **Atur DNS** di panel registrar:
   - `A` → IP yang diberikan hosting, atau
   - `CNAME` untuk `www` → `namadomain.netlify.app` (sesuai instruksi hosting).
5. Tunggu propagasi DNS (5 menit–24 jam), lalu aktifkan **HTTPS/SSL gratis**.
6. Setelah domain hidup, tambahkan kembali di `<head>`:

   ```html
   <link rel="canonical" href="https://namadomain.my.id/" />
   <meta property="og:url" content="https://namadomain.my.id/" />
   ```

   Keduanya sengaja dihapus sementara supaya tidak menunjuk domain orang lain.
   Setelah itu ganti `og:image` dan JSON-LD `image` menjadi URL absolut
   (`https://namadomain.my.id/assets/img/og-image.png`) agar terbaca scraper.

---

## 6. Sebelum go-live — daftar periksa

- [x] Semua placeholder `[ ... ]` sudah diganti
- [x] Foto profil terpasang (`assets/img/me.jpeg`, 207 KB)
- [x] `og-image.png` 1200×630 sudah dibuat dan dirujuk `og:image`
- [x] JSON-LD (`alumniOf`, `worksFor`, `sameAs`) sesuai data asli
- [x] `<time datetime>` sudah diperbarui
- [x] `npm run build` dijalankan ulang
- [x] Teruji tanpa JavaScript — semua isi tetap terbaca
- [x] CV diperkecil ke **476 KB** (dari 7,6 MB)
- [ ] `canonical` + `og:url` diaktifkan setelah domain `.my.id` aktif
- [ ] `og:image` dan JSON-LD `image` diubah ke URL absolut setelah deploy

---

## 7. Catatan teknis

- **Tailwind v4** dengan konfigurasi berbasis CSS (`@theme` di `src/input.css`).
  Tidak ada `tailwind.config.js` — token warna/tipografi didefinisikan langsung
  sebagai CSS custom property sehingga ikut berubah pada mode gelap.
- **Node ≥ 20** diperlukan hanya untuk build, bukan untuk menjalankan situs.
- `dist/styles.css` ≈ 25 KB (minified) dan di-commit agar situs bisa dibuka
  langsung tanpa `npm install`.
