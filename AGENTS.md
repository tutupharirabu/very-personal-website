# Very Personal Website: Agent Entry Point

Portofolio satu halaman milik Irfan Zharauri (Zara) yang tampil dan berperilaku seperti code editor. Astro statis tanpa framework UI: isinya berupa "file" yang dibuka sebagai tab. Teks situs berbahasa Inggris. Repo ini publik.

## Baca dulu

Setiap task:

1. `.agents/steering/project-conventions.md`: produk, istilah, fakta diri, nilai yang harus diubah bersamaan
2. `.agents/steering/structure.md`: letak kode dan kontrak antar-komponen
3. `.agents/steering/tech.md`: stack, perintah, verifikasi, deploy
4. `.agents/rules/engineering-rules.md`: scope, kode, git, definisi selesai

Sesuai pekerjaan:

- Menyentuh UI, gerak, atau teks: buka **keduanya**, `design/themes/very-personal-website/DESIGN.md` (token, komponen, angka, selera) dan `.agents/rules/design-rules.md` (cara kerja)
- Menyentuh `set:html`, URL, storage, data pribadi, atau dependensi: `.agents/rules/security-rules.md`

Routing skill dan agent: `.agents/rules/README.md`.

## Non-negotiables

- Semua isi ada di `src/data/*.js`. Komponen hanya menampilkannya.
- Fakta tentang Zara (jabatan, tanggal, angka, penghargaan) tidak pernah dikarang atau dibesarkan. Kalau tidak ada di `src/data/` atau ucapan user, tanyakan.
- Setiap warna berfungsi di tema gelap dan terang lewat token di `:root` `src/styles/global.css`.
- Font tetap IBM Plex Mono, termasuk saat mengejar performa.
- Tidak ada geser ke samping di 390px.
- Tanda pisah "—" dan titik tengah (U+00B7) tidak dipakai di teks situs.
- Merge ke `main` langsung tayang. Perubahan masuk lewat PR. Commit, push, dan merge hanya saat diminta.
