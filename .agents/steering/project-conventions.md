---
inclusion: always
---

# Very Personal Website: Project Conventions

## Produk

Portofolio yang memperkenalkan Zara sebagai coder kepada perekrut dan calon rekan kerja. Seluruh situs adalah code editor: pengunjung membaca profil di sidebar dan membuka "file" dari explorer.

| File di layar | Id | Isi |
|---|---|---|
| `readme.js` | `readme` | Foto, perkenalan, kabar 2026, tiga highlight |
| `projects/*.js` | slug di `projects.js` | Satu file per proyek, urutannya mengikuti `projects.js`: Eiger, TrackIt, MatchaKo, lalu SpaceRent paling bawah. Eiger dan TrackIt masih kosong <!-- 2026-12-26: "urutannya paling bawah spacerent atasnya matchako, lalu hilangkan iot itu dan pos dong" --> |
| `playground/*.js` | slug di `playground.js` | Proyek main-main yang bisa langsung dicoba: Tandurasa, lalu Stellar Express. Dipisah dari proyek kerja dan bisnis <!-- 2026-12-26: "jangan taruh di project untuk tandurasa dan stella-express enaknya seperti folder sendiri gitu", lalu "boleh deh playground" --> |
| `tools/*.js` | slug di `tools.js` | Alat developer: Tiksara, lalu pdf-gate |
| `experience.js` | `experience` | Pekerjaan, lalu usaha |
| `stack.js` | `stack` | Alat per kategori |
| `certs.js` | `certifications` | Sertifikat |

## Istilah

| Konsep | Di layar | Di kode |
|---|---|---|
| Satu halaman isi | nama file, misalnya `matchako.js` | `file`, `data-file`, `FileMeta` |
| Tab file yang terbuka | nama file dengan tombol × | `.tab`, `data-file-tab` |
| Daftar file di sidebar | Explorer | `.tree`, `data-file-open` |
| Panel di sidebar | Profile, Contact | `data-side-tab`, `data-side-panel` |
| Rail | deretan ikon di kiri, selalu ada di desktop | `.side-rail` |
| Panel sidebar tertutup di desktop | hanya rail yang tersisa | `data-sidebar="collapsed"` |
| Sidebar di HP | drawer di atas isi | `data-sidebar="open"`, `.editor__scrim` |
| Baris bernomor | baris kode | `Line`, `.line` |
| Baris hiasan | baris komentar ASCII | `AsciiBand`, `.line--deco` |
| Tulisan besar samar di latar | watermark | `data-watermark`, `.side-watermark`, `.inline-watermark` |

## Fakta diri

- Sumbernya hanya `src/data/` dan ucapan user. Status saat ini: fresh graduate Telkom University yang mencari peluang sebagai Fullstack Developer atau Product Engineer. Product engineering adalah identitas utama, DevSecOps minat pendukung, dan cybersecurity tidak lagi ditulis sebagai minat. Sudah tidak bekerja di MatchaKo; jabatannya dulu ditulis IT Operations Manager, mengikuti LinkedIn. Sejak Agustus 2026 magang sebagai Developer Engineer di PT. Eigerindo Multi Produk Industri, menurut LinkedIn (https://id.linkedin.com/in/irfan-zharauri). Status "actively looking" tetap ditulis selama magang ini berjalan.
  <!-- 2026-12-26: "aku masih actively looking for my next opportunity", "IT Operation Manager yang matchako itu dong biar mirip dengan yang ada di linkedin" -->
  <!-- 2026-12-27: "aku sudah tidak into ke cybersecurity, tapi masih mencoba devsecops dengan fokus ke product engineering", lalu "devsecops ke product engineering itu agak jauh ya keterhubungannya" -->
- Detail pekerjaan di perusahaan hanya ditulis sebatas yang sudah tampil untuk umum. Sistem internalnya tidak disebut.
  <!-- 2026-07-22: "ga jadi IT System analyst lagi sekarang"; 2026-07-23: "tambahkan aku juga aktif mencari peluang jadi Fullstack Developer" -->
- **Pencapaian ditulis percaya diri, tapi tidak melebihi kenyataan.** Pilih kata yang kuat untuk hal yang benar terjadi, dan jangan menambah skala, jumlah, atau istilah pendanaan.
  <!-- 2026-07-22, tentang highlight Arcadia: "cuman ubah kata kata nya jadi flexing gitu ya" -->
- Satu fakta sering muncul di beberapa file data. Cari namanya di seluruh `src/data/` sebelum mengubahnya.
- Pekerjaan dan usaha di `experience.js` diurutkan dari tanggal mulai terbaru. Entri baru masuk paling atas.
  <!-- 2026-12-26: "urutannya pengalaman paling atas paling baru" -->
- Highlight di `readme.js` hanya tiga: capstone FYEP, Arcadia Flora Tech, dan kelulusan.
  <!-- 2026-07-22: "ketiga fresh grad itu. sisa 2 nya hilangkan saja" -->

## Nilai yang harus diubah bersamaan

Mengubah satu saja menimbulkan bug yang tidak tertangkap build.

| Nilai | Tempat |
|---|---|
| Slug proyek | `slug` di `projects.js`, `playground.js`, atau `tools.js`, kunci `projectMeta` di `index.astro`. Kunci yang hilang membuat build gagal |
| Id file selain proyek | daftar `files` dan `data-file-tpl` di `index.astro`; `readme` juga di `closeTab()` `EditorShell.astro` dan `Sidebar.astro`; atribut panelnya ditulis tangan di `index.astro` |
| Nama folder explorer | `group` di `files` `index.astro`, `folders` di `Sidebar.astro` |
| Batas layar 860px | `@media` di `global.css`, `mobile` di `EditorShell.astro`, `sizes` di `BrowserFrame.astro`, `ProjectFile.astro`, dan `CertificationsFile.astro` |
| Judul quick facts | `heading` di `facts` `bio.js`, `factKeys` di `Sidebar.astro`. Judul yang tidak cocok hilang tanpa pesan |
| Label kontak | `label` di `social.js`, `keyFor` di `Sidebar.astro` |
| Label detail sertifikat | kunci `details` di `certifications.js`, `labels` di `CertificationsFile.astro` |
| Alamat situs | `site` di `astro.config.mjs` (canonical, `og:image`, dan sitemap mengikutinya), `public/robots.txt` |
| Key `theme` | `EditorShell.astro`, script inline `BaseLayout.astro` |
| Warna latar gelap `#121212` | `--bg-main` di `global.css`, `theme-color` di `BaseLayout.astro` |
| Ketebalan font | import `@fontsource` di `global.css`, preload di `BaseLayout.astro` |
