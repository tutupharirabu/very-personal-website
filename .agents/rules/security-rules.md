---
description: Aturan keamanan dan privasi Very Personal Website - set:html, storage, data pribadi di repo publik, tautan luar, dependensi.
globs: ["src/**", "public/**", "astro.config.mjs", "package.json"]
---

# Very Personal Website: Security Rules

Situs ini statis: tidak ada server, akun, form, atau data luar. Risikonya ada di HTML yang disisipkan dari file data, data pribadi di repo publik, dan dependensi build.

## HTML dari data

- `set:html` hanya untuk string yang ditulis sendiri di `src/data/*.js` dan `files-meta`. Jangan pernah memakainya untuk isi dari API, URL, atau storage.
- Markup di data terbatas pada `<strong>`, `<em>`, dan `<br />`.
- `EditorShell.astro` membuat elemen tab dengan `textContent`. Pertahankan.

## Storage

- `localStorage` hanya untuk `theme` dan `zara-editor-state`. Setiap akses dibungkus `try/catch`.
- Id file dari storage atau hash selalu dicocokkan ke `metaById` sebelum dipakai.

## Data pribadi

Repo ini publik, dan riwayat git tidak bisa ditarik kembali.

- Jangan menambah nomor telepon, alamat, nominal uang, nomor identitas, atau foto orang lain ke repo, termasuk ke komentar dan dokumen.
- Sebelum memasukkan screenshot proyek klien, pastikan tidak ada data orang sungguhan di dalamnya.
- Sertifikat dan nomornya di `certifications.js` sudah sengaja ditampilkan. Dokumen baru ditanyakan dulu.

## Tautan luar

- Tautan ke tab baru memakai `rel="noopener noreferrer"`.

## Dependensi

- Jalankan `npm audit` sebelum menambah atau memperbarui paket, dan sertakan `package-lock.json`.
- Jangan menjalankan `npm audit fix --force`: perintah itu boleh melompati versi mayor.

## Celah yang sudah diketahui

Belum diperbaiki. Sebutkan kalau pekerjaanmu menyentuhnya.

- `npm audit` per 2026-12-26: 5 temuan (2 tinggi, 3 sedang) dari `svgo` di dalam Astro. Perbaikan otomatisnya menurunkan Astro ke versi 5, jadi tunggu rilis Astro berikutnya. Dampaknya hanya ke proses build.
- Situs live belum mengirim header Content-Security-Policy. Script tema `is:inline` di `BaseLayout.astro` perlu hash kalau CSP dipasang.
