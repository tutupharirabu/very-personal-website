---
description: Aturan kerja Very Personal Website - scope, kode, performa, git, verifikasi, dan definisi selesai. Baca di setiap task.
---

# Very Personal Website: Engineering Rules

## Hard rules

- Jangan mengarang hasil verifikasi. Laporkan hanya perintah dan uji yang benar-benar dijalankan.
- Jangan commit, push, merge, atau deploy tanpa diminta. Merge ke `main` langsung mengubah situs live.
- Jangan meninggalkan placeholder, stub, mock, `TODO`, atau isi rekaan.
- Jangan menghapus sesuatu yang terlihat (font, tema, dekorasi) demi angka performa tanpa bertanya.

## Rule precedence

1. Instruksi langsung user di sesi berjalan.
2. `.agents/steering/**` dan `design/themes/very-personal-website/DESIGN.md`.
3. `.agents/rules/**`.
4. `AGENTS.md`, lalu `README.md`.

Aturan keamanan tidak kalah oleh preferensi gaya. Kalau kode dan dokumen berbeda, perbaiki salah satunya di perubahan yang sama.

## Sebelum mengubah kode

1. Baca file yang diubah dan semua pemakainya.
2. Cek tabel "Nilai yang harus diubah bersamaan" di `project-conventions.md`.
3. Cari pola yang sudah ada dan pakai ulang.
4. Untuk bug yang penyebabnya belum terbukti, ukur atau reproduksi dulu.

## Scope

- Kerjakan yang diminta saja. Masalah lain cukup dilaporkan.
- **Permintaan mengganti satu teks hanya mengubah teks itu.** Judul tab browser, nama file `readme.js`, breadcrumb `~/zara`, akar explorer `zara/`, dan watermark adalah teks yang berbeda.
  <!-- 2026-07-23: judul situs diganti, tab readme ikut diganti (2468fe2), lalu dikembalikan (c79ff4d) -->
- `BaseLayout.astro`, `global.css`, dan `astro.config.mjs` berdampak ke semua layar. Setelah menyuntingnya, baca diff-nya dan kembalikan perubahan yang tidak diminta.
- Hapus kode yang dibuat usang oleh perubahanmu, termasuk selector CSS dan field data.

## Kode

- Komponen `.astro` berisi markup dan `<script>` miliknya. Isi ada di `src/data/`.
- Tanpa framework UI dan library animasi. Dependensi baru butuh alasan konkret dan persetujuan user.
- Jangan memasang analitik Vercel atau integrasi host lain; hosting-nya Cloudflare.
  <!-- 2026-07-22: "hilangkan vercel analytics dsb itu karena aku menggunakan cloudflare kok" -->
- Gambar lewat `astro:assets` dengan `widths`, `sizes` sesuai lebar tampilnya, dan `width`. Tanpa `width`, file aslinya ikut terbit. Screenshot memakai `Shot.astro`.
- Komentar satu baris, hanya untuk "mengapa" yang tidak terlihat dari kode.

## Performa

- Target Lighthouse 100 di HP dan desktop, diukur di versi build.
  <!-- 2026-07-23: "tolong perbaiki apa yang masih bermasalah sehingga skornya bisa perferct" -->
- File selain `readme` tetap di dalam `<template>`, supaya DOM awal kecil.
- `music.mp3` (5,3 MB) tetap `preload="none"`.
- Animasikan `transform` dan `opacity`. Klaim "lebih cepat" harus disertai angka sebelum dan sesudah.

## Git

- Kerjakan di branch, lalu buka PR ke `main`. Push langsung ke `main` ditolak.
- Setelah PR di-merge, hapus branch lokal dan remote.
  <!-- 2026-12-30: "oke hapus branchnya sekalian ya dan tanamkan jadi rules dong" -->
- Format commit: `<type>(<scope>): <ringkas>` dalam bahasa Inggris. Scope yang sudah dipakai: `meta`, `ui`, `assets`.
- Satu commit untuk satu tema besar. Perubahan yang tidak berkaitan tidak digabung.
- Rencana dan catatan kerja agent (`plans/`, laporan audit, screenshot uji, folder memori agent) tidak masuk repo.

## Definisi selesai

- Perilaku yang diminta jalan di desktop dan HP, tema gelap dan terang.
- Verifikasi sesuai `tech.md` §Verifikasi sudah dijalankan setelah edit terakhir.
- Tidak ada file sementara, server uji yang masih hidup, atau perubahan di luar scope.
- Dokumen yang terdampak ikut diperbarui: token, komponen, atau selera ke `DESIGN.md`; kontrak ke `structure.md`; perintah atau deploy ke `tech.md`.

## Laporan akhir

Sebutkan hasil, file yang berubah, pemeriksaan yang dijalankan, dan yang belum diuji (Safari dan HP sungguhan bila memang belum).
