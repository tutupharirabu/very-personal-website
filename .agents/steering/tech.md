---
inclusion: always
---

# Very Personal Website: Tech

## Stack

| Bagian | Pilihan |
|---|---|
| Framework | Astro 7, output statis, tanpa adapter dan tanpa integrasi UI |
| Interaksi | `<script>` biasa di dalam komponen |
| Gaya | `global.css` dengan token di `:root`; Tailwind CSS 4 lewat `@tailwindcss/vite` untuk reset saja |
| Font | IBM Plex Mono 400, 500, 600, 700, di-host sendiri lewat `@fontsource` |
| Sitemap | `@astrojs/sitemap` |
| Runtime | Node 20.19 ke atas atau 22.12 ke atas, npm |

Dokumentasi: https://docs.astro.build. Cek di sana sebelum memakai API dari ingatan.

## Perintah

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil ke dist/
npm run preview   # berjalan di background; hentikan dengan npx astro preview stop
```

Pakai `--port` kalau 4321 terpakai project lain, dan jangan mematikan proses yang bukan milik repo ini.

## Verifikasi

Belum ada test, lint, atau CI. Typecheck memakai TypeScript sementara, tanpa menambah dependensi. Hasil dasarnya bersih, dan file `.astro` tidak ikut diperiksa:

```sh
npm exec --yes --package=typescript@5.9 -- tsc --noEmit -p .
```

| Perubahan | Minimal yang dijalankan |
|---|---|
| Dokumen atau komentar | Tidak perlu build |
| `src/data/` | `npm run build`, lalu buka file yang menampilkannya |
| Markup atau CSS | `npm run build`, lalu cek 390px, 1280px, dan 1920px di kedua tema |
| `EditorShell.astro`, `tabs.js` | Seret tab dengan mouse, tekan-tahan di HP, Escape, lalu muat ulang; buka, pindah, dan tutup tab termasuk yang terakhir; muat ulang; `#file-stack` dengan sesi kosong dan sesi tersimpan; panah, Home, End, dan Delete; sidebar di desktop dan HP |
| `Sidebar.astro` | Profile dan Contact bolak-balik cepat, rail, drawer HP, reduced motion |
| `Viewer.astro` | Buka dari screenshot desktop, HP, gambar utama, dan sertifikat; tutup dengan ×, Escape, dan klik di luar; Cmd/Ctrl+klik; tombol dan panah kiri/kanan sampai berputar; 390px |
| `MusicToggle.astro` | Putar dan jeda, volume dengan mouse, keyboard, dan sentuhan |
| Font atau `<head>` | Semua ketebalan tampil sebagai IBM Plex Mono, tema terang tanpa kilat saat dimuat |

Kosongkan `localStorage` sebelum menguji kunjungan pertama, karena sesi lama selalu dipulihkan.

## Deploy

- Cloudflare Pages, project `very-personal-website`. Build `npm run build`, output `dist`.
- `main` dilindungi ruleset `Protect main`: perubahan masuk lewat PR, check `Cloudflare Pages` harus lulus, dan force push serta penghapusan branch ditolak, juga untuk pemilik repo. Merge ke `main` otomatis tayang.
  <!-- 2026-12-26: "ini protect main branch dong" -->
- Setiap PR mendapat alamat pratinjau dari Cloudflare, tertulis di komentar PR. Cek di sana sebelum merge.
- Produksi: https://zara.is-a.dev. Alamat bawaan Cloudflare: https://very-personal-website.pages.dev.
  <!-- 2026-12-26: "ini emang menggunakan domainnya adalah zara.is-a.dev kok" -->
- `irfanzharauri.com` bukan alamat situs ini. Domain itu hanya dipakai untuk email.
