---
inclusion: always
---

# Very Personal Website: Structure

## Pohon direktori

```text
src/
├── pages/index.astro           daftar file, warna titik, dan watermark; satu-satunya rute
├── layouts/BaseLayout.astro    <head>, preload font, tema sebelum paint
├── components/
│   ├── MusicToggle.astro       tombol musik dan volume; di desktop CSS menaruhnya di rail
│   └── ide/
│       ├── EditorShell.astro   kerangka editor, tab, buka/tutup file, tema, sidebar, sesi
│       ├── Sidebar.astro       Profile, Contact, explorer, rail, typewriter
│       ├── Line.astro          satu baris bernomor
│       ├── AsciiBand.astro     baris hiasan
│       ├── BrowserFrame.astro  bingkai jendela browser untuk gambar utama proyek
│       ├── Shot.astro          kartu screenshot
│       ├── Viewer.astro        popup gambar utuh untuk semua tautan data-viewer
│       └── files/              isi tiap file; ProjectFile dipakai semua proyek, NotFoundFile untuk yang belum ditulis
├── scripts/tabs.js             tombol panah untuk semua tablist, dan urutan tab file yang bisa diseret
├── scripts/iso-404.js          ilustrasi halaman 404, sebuah custom element
├── data/                       seluruh isi situs
├── styles/global.css           token dan semua gaya komponen
└── assets/                     gambar dan musik, diproses Astro
public/                         logo dan robots.txt
design/themes/very-personal-website/DESIGN.md
.agents/                        rules/ dan steering/
```

## Penempatan

| Yang ditambah | Tempat |
|---|---|
| Teks, proyek, pengalaman, alat, sertifikat, kontak | `src/data/` |
| Proyek baru | Objek di `projects.js`, atau `playground.js` untuk folder `playground/`, atau `tools.js` untuk folder `tools/`, di posisi yang diminta user, gambar di `assets/ProjectDetail/<nomor>/`, lalu `projectMeta` di `index.astro` |
| Jenis file baru | Komponen di `ide/files/`, entri di `files` dan `<template>` di `index.astro` |
| Perilaku tab, sesi, tema, sidebar | `<script>` di `EditorShell.astro` |
| Perilaku panel sidebar | `<script>` di `Sidebar.astro` |
| Gaya | `global.css`, di bagian berkomentar yang sesuai |

## Siklus file

1. `readme` sudah ada di DOM. File lain ada di `<template data-file-tpl="<id>">`.
2. `openFile(id)` menyalin template ke `#editor-body` sekali, membuat tab, lalu memanggil `activate(id)`.
3. `activate(id)` mengatur tab terpilih, panel yang tampil, watermark, dan item explorer yang aktif, lalu menyimpan sesi.
4. `closeTab(id)` menghapus tab dan panelnya, kecuali panel `readme`. Tab berikutnya aktif, atau state kosong tampil.

Akibatnya:

- `<script>` di dalam komponen `ide/files/` tidak boleh mencari elemen saat halaman dimuat, karena isinya belum ada di DOM. Script di dalam `<template>` juga tidak dijalankan. Pakai event delegation di `document`, atau custom element yang didaftarkan dari luar template seperti `iso-404`.
- Listener yang dipasang langsung ke isi file hilang saat tabnya ditutup.
- Isi selain `readme` tidak ada di teks halaman sebelum dibuka, jadi tidak terbaca tanpa JavaScript.

## Sesi

- `zara-editor-state` menyimpan `{ open, active }`. Saat dimuat, sesi itu dipulihkan (atau file pertama dibuka), lalu `#file-<id>` dibuka di atasnya dan hash-nya dihapus.
- Id panel memakai awalan `panel-`, bukan `file-`, supaya browser tidak ikut menggulir ke hash.
- Status sidebar dan panel Profile/Contact tidak disimpan.

- Status sidebar hanya diubah lewat `setSidebar()`, yang ikut mengatur `aria-expanded` dan `inert`.

## Atribut state

| Atribut | Nilai | Arti |
|---|---|---|
| `data-theme` di `<html>` | `dark`, `light`, kosong | Tema. Kosong berarti gelap |
| `data-sidebar` di `.editor` | kosong | Desktop terbuka, HP tertutup |
| | `collapsed` | Desktop: hanya rail 48px |
| | `open` | HP: drawer dan scrim |
| `data-collapsed` di `.tree-folder` | `true`, `false` | Folder explorer |

## Baris bernomor

- Setiap `Line` berada di dalam `.code`, boleh lewat pembungkus seperti `.split`, supaya counter CSS urut. `AsciiBand` menghasilkan `.line` sendiri.
- Kolom isi memakai `minmax(0, 1fr)` dan teks yang tidak patah baris berada di elemen blok dengan `overflow: hidden`. Tanpa keduanya, baris ASCII dan pembatas melebarkan halaman di HP.

## Area gulir

Desktop menggulir `.editor__body`. Di 860px ke bawah yang menggulir adalah dokumen. Kode yang mengatur posisi gulir harus menangani keduanya, seperti `activate()`.
