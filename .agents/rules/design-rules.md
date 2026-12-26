---
description: Aturan kerja UI portofolio code editor Zara - token, komponen, gerak, aksesibilitas, teks, dan gerbang kualitas visual. Baca sebelum mengubah UI, lalu lanjut ke DESIGN.md.
globs: ["src/components/**", "src/layouts/**", "src/pages/**", "src/styles/**", "src/data/**", "public/**", "design/**"]
---

# Very Personal Website: Design Rules

**Buka `design/themes/very-personal-website/DESIGN.md` sebelum menulis markup atau CSS.** File ini hanya mengatur cara bekerja; nama token, daftar komponen, angka, dan selera ada di sana. Kalau berbeda, `DESIGN.md` yang berlaku.

## 1. Sebelum mengubah UI

1. Baca `DESIGN.md`.
2. Cari class yang sudah ada di `global.css`. Jangan membuat varian baru untuk kebutuhan yang sudah tertutup.
3. Tentukan state yang terdampak: tanpa file terbuka, sidebar tertutup, drawer HP terbuka, fokus, dan sesi yang dipulihkan.
4. Tentukan perilakunya di HP, tema terang, dan dengan reduced motion.
5. Ajukan dulu perubahan arah visual besar.

## 2. Token dan komponen

- Pakai token `:root`. Token yang salah nama gagal tanpa pesan, jadi cari namanya dulu di `global.css`.
- Token baru selalu punya nilai gelap dan terang, dan dicatat di `DESIGN.md` di perubahan yang sama.
- Gaya ditulis di `global.css`. Jangan memakai utility Tailwind di markup.
- Aturan yang hanya berlaku untuk satu file diberi selector `[data-file='<id>']`, bukan mengubah class bersama seperti `.line` atau `.code-title`.
- Tidak menambah font, library ikon, atau library animasi.

## 3. Yang tidak dipakai

- Emoji sebagai ikon, glassmorphism, teks gradien, badge pill di atas judul, dan grid kartu ikon.
- Fade-in saat scroll dan `hover: scale`.
- `transition: all`.

## 4. Gerak

- Gerak harus punya tugas: umpan balik, perubahan state, atau kesinambungan ruang. Nilainya diambil dari `DESIGN.md` §7.
- Yang dipakai berulang (pindah tab file, buka file, hover, ganti tema) tetap instan.
- Setiap gerak baru punya perilaku `prefers-reduced-motion`.

## 5. Aksesibilitas

Target WCAG 2.2 AA:

- Kontras teks minimal 4,5:1 di kedua tema, batas kontrol dan garis fokus minimal 3:1. Ukur terhadap latar tempat teks itu benar-benar tampil.
- Target sentuh minimal 44px di layar 860px ke bawah.
- `role="tab"` dan `role="tree"` hanya dipakai bersama perilaku keyboard-nya. Tanpa itu, pakai tombol biasa.
- Isi yang muncul saat hover juga muncul saat fokus dan saat disentuh, dan tetap terbuka selagi kursor bergerak ke arahnya.
- Elemen yang hilang setelah ditekan memindahkan fokus ke tempat yang masuk akal, bukan ke `<body>`.
- Hiasan (`AsciiBand`, watermark, SVG) `aria-hidden="true"`. Kontrol ikon punya `aria-label`.

## 6. Teks

- Teks situs berbahasa Inggris dan ditulis langsung dalam bahasa Inggris, bukan diterjemahkan per kalimat.
- Tidak ada "—" dan titik tengah (U+00B7). Tulis ulang kalimatnya, lihat `DESIGN.md` §9.
- Mengganti satu teks tidak ikut mengganti teks lain yang mirip. Lihat `engineering-rules.md` §Scope.

## 7. Mencatat koreksi

Koreksi desain dari user dicatat di bagian `DESIGN.md` yang sesuai, dengan tanggal dan kata-kata aslinya di komentar. Jangan menambah aturan selera yang tidak pernah dikatakan user, dan jangan mengarang alasannya. Repo ini publik: jangan mengutip bagian yang memuat hal pribadi.

## 8. Referensi

- Referensi luar menjawab satu keputusan konkret: catat apa yang diambil dan tidak.
- Kirim hanya query teks generik ke layanan luar. Jangan mengunggah screenshot, kode, atau aset tanpa izin.
- `21st check src` berjalan lokal. Temuan `design-hardcoded-color` di blok `:root` adalah definisi token, bukan cacat.

## 9. Gerbang kualitas

Sebelum menyatakan selesai, periksa di browser:

- File yang berubah di 390px, 1280px, dan 1920px, di tema gelap dan terang.
- Di 390px tidak ada geser ke samping, dan drawer tampil di atas isi.
- Fokus keyboard, state yang terdampak, dan reduced motion.

Agent yang menulis kode tidak menilai hasilnya tanpa melihat render.
