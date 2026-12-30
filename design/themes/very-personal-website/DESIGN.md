# Design system Very Personal Website

Status: **AKTIF**, menggambarkan kode per 2026-12-26.

Sumbernya `src/styles/global.css`: token di `:root`, nilai terang di `:root[data-theme='light']`, lalu komponen per bagian berkomentar. Kalau kode dan file ini berbeda, perbaiki salah satunya di perubahan yang sama.

Aturan yang dicetak tebal adalah selera user. Kata-kata aslinya ada di komentar bawahnya. "Alasan: tidak disebutkan" berarti jangan menebak alasannya.

## 1. Tampilan

**Code editor yang bisa dibaca.** Bidang datar gelap, garis tipis 1px, satu font monospace, dan nomor baris di setiap isi. Gelap adalah bawaan, terang adalah pilihan.

1. **Seluruh situs merepresentasikan Zara sebagai coder.** Elemen baru harus punya padanan di editor sungguhan: tab, file, komentar, folder, panel. Kalau tidak punya, kemungkinan besar tidak cocok.
   <!-- 2026-07-22: "susun seperti ini saja, karena website ini full untuk merepresentasikan aku sebagai coder aja" -->
2. **Isinya tetap bacaan.** Judul besar, paragraf pendek, dan screenshot proyek yang jelas. Hiasan kode selalu lebih redup daripada isi.
3. **Satu aksen.** `--accent` menandai pilihan aktif, tautan, dan nomor baris yang disorot.

## 2. Warna

Kontras dihitung dengan WCAG 2.x terhadap `--bg-main`, lalu `--bg-side`.

| Token | Gelap | Kontras | Terang | Kontras | Dipakai untuk |
|---|---|---|---|---|---|
| `--bg-main` | `#121212` | | `#fbfbfa` | | Area isi |
| `--bg-side` | `#181818` | | `#f1f1ef` | | Sidebar |
| `--bg-bar` | `#141414` | | `#ececeb` | | Bilah tab, bilah HP, kepala panel |
| `--bg-active` | `#1e1e1e` | | `#ffffff` | | Tab aktif, dasar bingkai browser |
| `--bg-inset` | `#0d0d0d` | | `#f4f4f2` | | Alas foto dan screenshot |
| `--border` | `#262626` | 1,24 / 1,17 | `#deddda` | 1,31 / 1,20 | Pembatas hiasan saja |
| `--text` | `#bcbcbc` | 9,86 / 9,35 | `#40403c` | 10,06 / 9,21 | Teks isi |
| `--text-strong` | `#ffffff` | 18,73 / 17,76 | `#16160f` | 17,55 / 16,07 | Judul, label, pilihan aktif |
| `--muted` | `#8b8b8b` | 5,50 / 5,21 | `#6b6b64` | 5,18 / 4,75 | Metadata, nomor baris |
| `--deco` | `#303030` | 1,42 / 1,35 | `#d8d8d2` | 1,38 / 1,27 | Baris ASCII. Jangan untuk teks yang perlu dibaca |
| `--accent` | `#4e94ce` | 5,75 / 5,45 | `#195fce` | 5,68 / 5,20 | Tautan, pilihan aktif |

Warna sintaks hanya untuk teks yang memang tampil sebagai kode: `--syntax-tag`, `--syntax-attr`, `--syntax-string`, `--syntax-key`, `--syntax-content`, dan `--syntax-comment`. Yang paling rendah kontrasnya `--syntax-comment`: 5,09 / 4,83 di gelap, 5,43 / 4,97 di terang.

Titik warna di tab dan explorer berasal dari `accent` di `index.astro`. Itu identitas file, bukan token, dan selalu didampingi nama filenya.

## 3. Tipografi

- **Font situs adalah IBM Plex Mono 400 sampai 700, dan tidak berubah oleh pekerjaan performa atau refactor.** Import ketebalannya di `global.css` tidak dihapus tanpa mengganti pemakaiannya.
  Alasan: tidak disebutkan. Kejadiannya, optimasi Lighthouse menghapus `@font-face` dan situs jatuh ke font sistem.
  <!-- 2026-07-23: "lah kenapa fontnya berubah sekarang?" -->

| Ukuran | Dipakai untuk |
|---|---|
| `clamp(2.25rem, 5cqi, 3.75rem)` | `.code-title`, satu per file, ketebalan 700, tinggi baris 1,05. Mengikuti lebar file, bukan jendela |
| 1rem | `.code-h`, ketebalan 600; `.code-p--lead`, bacaan utama sebuah file |
| 14px | `.code-p`, teks pendukung |
| 13px | Tab, explorer, `.code-sub`, baris ASCII |
| 12px | Sumber di sidebar, nomor baris, keterangan gambar, URL |
| 11,5px dan 11px | Hanya sidebar di 600px ke bawah. Jangan ditambah |

- Paragraf dibatasi 68ch, `.code-p--lead` 65ch. Paragraf memakai `text-wrap: pretty`, judul kecil `balance`.
- Nomor baris memakai `tabular-nums` dan sejajar dengan garis dasar baris pertama teksnya. Baris berisi gambar sejajar dengan tepi atas gambar.

## 4. Bentuk dan tata letak

- Garis 1px `--border`. Radius: 4px tombol tutup tab, 5px item explorer, 6px tombol ikon dan screenshot kecil, 8px bingkai browser dan popup gambar, 12px foto.
- Bayangan hanya untuk yang terangkat dari halaman: bingkai browser, foto, popup gambar, dan drawer HP.
- Lebar sidebar `--side-w` 360px, sudah termasuk rail `--rail-w` 48px, kolom nomor `--gutter` 3rem (2rem di HP).

| Batas | Perubahan |
|---|---|
| File ≥ 1080px (lebar file, bukan jendela) | `.split` menjadi dua panel |
| ≤ 860px | Satu kolom, bilah HP, sidebar jadi drawer |
| ≤ 600px | Jarak rapat, tab bisa digeser, target explorer lebih tinggi |

- **Di HP, halaman selalu pas dengan lebar layar.** Tidak ada geser ke samping.
  <!-- 2026-07-23: "ini kenapa tampilan di mobile tidak menyesuaikan lebarnya begitu?" -->
- **Di HP, sidebar adalah drawer yang melayang menutupi isi, tidak pernah mengambil tempat di awal halaman.** Drawer menutup sendiri setelah sebuah file dipilih.
  <!-- 2026-07-23: "sidebarnya malah diatas begitu? tolong perbaiki" -->
- **Baris ASCII memenuhi lebar area isi di semua ukuran layar.** Di dalam split, areanya adalah panelnya.
  <!-- 2026-07-22: "ascii band nya tolong mentokkan sesuai lebar halaman bisakah?" -->
- **Jarak di antara blok terasa, tapi rapat.** Di sidebar setiap `<p>` dan `<li>` terpisah lewat `.gap` (0,55em), bukan baris kosong. Jarak dari hiasan ke judul file juga kecil.
  Alasan: spasi yang terlalu besar mengganggu UX, terutama di HP.
  <!-- 2026-07-22: "per paragraf terpisah dong", "<li> nya tolong pisahkan juga sama seperti <p> diatasnya itu", "spasi dengan line 7 dengan judul masih terlalu besar. buat lebih kecil"; 2026-07-23: "ini emang sengaja spasinya besar sekali begini? tolong perbaiki untuk menjaga UX lebih baik" -->

- Target sentuh di 860px ke bawah minimal 44px.

Urutan tumpukan: watermark 0, isi 1, bilah HP 20, tombol musik 30, scrim 40, drawer 50. Popup gambar memakai `showModal()`, jadi selalu paling atas.

## 5. Komponen

### Tab dan explorer

- **Tab hanya muncul untuk file yang dibuka pengunjung.** Kunjungan pertama dimulai dengan `readme.js` saja.
  <!-- 2026-07-22: "file yang terbuka diatasnya ini dinamis ketika di klik baru muncul bukan yang langsung muncul semua seperti sekarang" -->
- **Memuat ulang halaman mengembalikan tab dan file terakhir.** Jangan melempar pengunjung kembali ke `readme.js`.
  <!-- 2026-07-22: "simpan state terakhir ketika user membuka halaman ini sehingga ketika refresh dia tidak terpental terus ke awal" -->
- **Tab bisa dipindah-pindah.** Mouse: seret. Sentuhan: tekan-tahan 350ms lalu geser, supaya geser cepat tetap menggulir deretan tab. Keyboard: Alt+Shift+panah. Escape membatalkan, dan urutannya ikut tersimpan di sesi.
  <!-- 2026-12-26: "ini bisa dipindah pindah dong tab nya hehe" -->
- Tautan `#file-<id>` membuka file itu di atas sesi yang dipulihkan, lalu hash-nya dihapus supaya muat ulang tidak kembali ke sana.
- Keyboard: panah, Home, dan End pindah tab; Delete menutup tab. Tombol × hanya untuk mouse dan sentuhan.
- Explorer adalah `<nav>` berisi tombol biasa dengan `aria-current` dan `aria-expanded`, bukan `role="tree"`.
- **Melipat folder tidak menggeser Explorer.** Yang di bawah folder naik, sisanya kosong di dasar panel. Tinggi `.tree` dihitung dari jumlah baris (`--rows` × `--row`), jadi tinggi baris diubah lewat `--row`, bukan padding.
  <!-- 2026-12-26: "kalau aku collapse project malah dia nurunin yang atas? harusnya tetap stay dong yang ke lipat yang bawahnya" -->
- Tab file selalu bernama `readme.js`, `<proyek>.js`, dan seterusnya. Tab `readme.js` tidak ikut berganti nama saat judul situs berubah.

- Bilah tab hanya berisi tab. Tombol lain masuk ke rail, atau ke bilah HP.
  <!-- 2026-12-26: "lalu ini taruh dimana ya enaknya karena itu toogle drawer sidebar dan toogle dark/light", lalu "gas" untuk usulan rail -->

### Sidebar

- **Di desktop, rail ikon selalu terlihat**: buka/tutup, Profile, dan Contact di atas; musik dan tema di bawah. Rail tetap ada, baik panel di sebelahnya terbuka maupun tertutup. Hanya panelnya yang membuka dan menutup.
  <!-- 2026-07-22: "side itu di klik profile dan contact itu yang collapse ke kiri bukan semuanya hilang gitu"; 2026-12-26, tentang rail: "jangan hilangkan ini dong" -->
- Drawer HP menutup dengan Escape, ketukan di luar, atau setelah memilih file. Selama terbuka, isi di belakangnya `inert`.
- Profile berisi perkenalan singkat dan quick facts. Quick facts tetap ada saat bagian lain disederhanakan.
  <!-- 2026-07-22: "bisa ga di sederhanakan saja cuman quick facts nya tetap dipertahankan" -->

### Baris kode

- **Nomor baris menyala mengikuti kursor**, langsung tanpa transisi, bukan mengikuti posisi gulir.
  <!-- 2026-07-22: "nomor baris nyala mengikuti cursor" -->

- Pembatas bagian memakai `.code-divider` berisi `// Nama bagian`. Garisnya digambar CSS, bukan deretan tanda.

### Watermark

- **Watermark selalu menyebut bagian yang sedang tampil**, terbaca utuh, tidak terbalik, dan tidak menembus ke panel sebelahnya. Ukurannya dikecilkan kalau katanya panjang.
  <!-- 2026-07-22: "tulisann orientasinya kebalik bang", "tulisan di contact itu masih profile lho harusnya contact juga", "ga kelihatan sampai habis lagi tulisannya", "watermark nya kok tembus ke sebelah begitu", "font business dibuat lebih kecil lagi dong sehingga keterbacaannya lebih jelas" -->
- `experience.js` punya dua, masing-masing di dalam panelnya: `work` untuk pekerjaan dan `business` untuk usaha. Yang panjang memakai `.inline-watermark--long`.
  <!-- 2026-07-22: "harusnya di venture or business juga dikasih watermark business gitu dibawahnya work gitu" -->

### File proyek

- **Urutannya selalu: gambar utama, Overview, Challenge, Screens, Discovery, Summary.** Role, Year, Timeline, Stack, dan Website (kalau ada) berada di samping Overview, di bawah gambar utama.
  <!-- 2026-07-22: "overview diikuti dengan problem statements or challenge lalu screen dilanjutkan dengan discovery dan terakhir summary", "Role, Year, Timeline, Stack, dan Website (opsional) itu ditaruh samping sampingan dengan overview" -->
- Dua split sama lebar mengapit Screens yang selebar file: gambar dan fakta | Overview dan Challenge, lalu Discovery | Summary.
- Gambar utama memakai `BrowserFrame`, sisanya `Shot`. Screenshot tegak otomatis masuk baris HP: enam kolom yang memenuhi lebar file. Siapkan enam gambar supaya barisnya penuh.
  <!-- 2026-12-26: "mobile nya tolong tambahkan biar full dong disini" -->
- **Screenshot yang diklik terbuka di popup, bukan di tab baru.** Satu `<dialog>` di `Viewer.astro` melayani semua `Shot` dan `BrowserFrame`, termasuk sertifikat. Isinya nama gambar, urutan (`2/13`), tautan `new tab ↗`, dan tombol tutup. Menutup juga dengan Escape atau klik di luar. Cmd/Ctrl/Shift+klik tetap membuka tab baru.
  <!-- 2026-12-26: "ini kalau di klik muncul modal popups dong" -->
- **Di popup bisa pindah gambar tanpa menutupnya.** Tombol sebelumnya/berikutnya dan panah kiri/kanan memutari semua gambar di file yang sama, tanpa animasi. Tombolnya diam di tepi layar (di HP di bawah gambar), karena lebar popup berubah antara gambar mendatar dan tegak.
  <!-- 2026-12-26: "tambahin dong tombol geser ke gambar berikutnya biar ga usah tutup dulu" -->
- Satu produk satu file, walaupun pernah dibangun ulang. Versi lamanya cukup disebut di Overview.
  <!-- 2026-12-26: "itu file proyek spacerent v1 dan v2 hilangkan saja dong sekarang sudah ada spacerent-btp yang jadi satu itu" -->
- **Proyek yang belum ditulis tetap muncul di explorer dan membuka halaman 404.** Cukup `{ slug, empty: true }` di `projects.js`. `NotFoundFile` berisi judul, `// 404: <file> is still empty`, tautan ke proyek yang sudah jadi, dan ilustrasi di panel kanan.
  <!-- 2026-12-26: "tambahkan dulu eiger.js dan trackit.js tapi isinya kosongkan dulu saja dengan 404 error page dengan yang disesuaikan dengan style page ku" -->
- Ilustrasi 404 (`iso-404.js`) adalah tiga tombol keyboard isometrik. Garis `--text`, muka tombol memakai token latar, dan hanya angka 0 yang memakai `--accent`. Setiap frame diproyeksikan ulang dari 3D, jadi jangan memutar atau menskalakannya dengan CSS.
- File `playground/` memakai tata letak yang sama tapi lebih pendek: `// How it works` menggantikan Challenge, tanpa Role, Timeline, Discovery, dan Summary, plus tautan Source ke repo publiknya. Isinya tiga layar desktop dan enam layar HP.
- File `tools/` memakai tata letak pendek yang sama dengan `playground/`, dengan tautan Source ke repo publiknya. Screenshot-nya layar desktop, karena alatnya berjalan di development.
- Screenshot diambil dari halaman publik tanpa data orang sungguhan. Di Stellar Express, hanya foto berkredit NASA yang ditampilkan, karena banyak foto lain di arsipnya punya hak cipta.

```astro
<!-- Benar: potongan seragam, bisa dibuka utuh, dan file aslinya tidak terbit -->
<Shot src={g.src} caption={g.caption} widths={[480, 960]} sizes="(max-width: 860px) 45vw, 30vw" />

<!-- Salah: tanpa width, Astro ikut menerbitkan file asli sebagai cadangan -->
<Image src={g.src} alt={g.caption} widths={[320, 640]} sizes="300px" />
```

### Split editor

`.split` membagi satu file menjadi dua panel bernomor, seperti editor yang dibelah. Kiri untuk bacaan utama, kanan (`.split__side`) untuk pendukungnya. Di file yang sempit keduanya bertumpuk dengan urutan yang sama.

| File | Kiri | Kanan |
|---|---|---|
| `readme.js` | Foto, judul, dan perkenalan | Kabar 2026 dan highlight |
| `experience.js` | Pekerjaan | Usaha. Judul file berada di atas kedua panel |
| `projects/*.js`, `playground/*.js`, `tools/*.js` | Gambar utama dan fakta; Discovery | Overview dan Challenge; Summary. Sama lebar |
| `certs.js` | Sertifikat terbaru | Sertifikat berikutnya. Memakai `.split--even`, dua panel sama lebar untuk isi yang setara |

- Pakai split hanya kalau isinya memang punya dua kelompok.

- Bacaan utama di kiri memakai `.code-p--lead`, isi panel kanan `.code-p`. Keduanya `--text`, bukan `--muted`.
- Jarak membesar menurut hubungan: judul ke `//` keterangannya 8px, keterangan ke paragraf 24px, antarparagraf 16px.
- Setiap paragraf tetap satu `Line`, supaya nomornya menyala sendiri saat disorot.

### Sertifikat

- Gambarnya memakai `Shot`: dipotong ke bingkai 3:2 yang sama dari bagian atas, supaya detail di bawahnya sejajar. Seluruh kartunya membuka gambar utuh selebar 1200px di popup. Pemindaian asli tidak ikut terbit.
- Detailnya memakai `.facts`, pasangan label dan nilai. Labelnya di `labels` `CertificationsFile.astro`.
- Yang terbaru paling awal.

### Allowlist di stack

`.allow` menampilkan satu kategori per baris: `# Kategori` di kiri, alatnya berjajar dengan `✓` di kanan. Di file yang lebih sempit dari 700px, kategorinya pindah ke atas alatnya. Tanda `✓` digambar CSS, jadi isi `stack.js` cukup nama alatnya.

### Foto di readme

- **Foto berada di atas "Why hello there!", rata kiri dengan teks, dan cukup besar** (280px, 220px di bawah 1024px). Jangan mengubah lebar baris untuk menaruhnya di samping judul.
  <!-- 2026-07-22: "fotoku ditaruh diatas why hello there! aja dengan lebih besar daripada sekarang sehingga tidak usah ngakalin lebar line nya gitu", "rata kiri dong gambarnya" -->

### Tombol

| Class | Dipakai untuk |
|---|---|
| `.icon-btn` | Ikon di bilah HP |
| `.side-rail__btn` | Ikon di rail |
| `.side-tab`, `.side-close` | Kepala sidebar. Garis aktifnya menganggap kedua label sama lebar (7 huruf); ukur ulang kalau labelnya berubah |
| `.tab`, `.tab__close` | Tab file |
| `.tree-item`, `.tree-folder__label` | Explorer |
| `.code-link` | Tautan di dalam file |
| `.music__btn` | Musik: di rail pada desktop, melayang di kanan bawah pada HP. Slider `.music__vol` yang muncul saat hover, fokus keyboard, atau disentuh |

Ikon berupa SVG inline `currentColor`. Tidak ada tombol utama atau CTA bergaya pemasaran.

## 6. Identitas

- Judul tab browser: `//--- Zara Website // Full-Stack Alchemist`.
- Pemisah di judul memakai `//`, seperti komentar kode. Lihat larangan tanda pisah di §9.
- Ikon tab browser memakai logo Zara (`public/logo.webp`), bukan ikon bawaan framework.
  <!-- 2026-07-23: "aku kan punya logo untuk website ku, tolong ganti dong dari logo vue ke logo ku itu" -->

## 7. Gerak

Editor terasa cepat karena yang dipakai terus-menerus tetap instan. Yang bergerak hanya ini:

| Gerak | Nilai | Tempat |
|---|---|---|
| Typewriter panel Profile dan Contact | 1200ms, kecepatan tetap | `typeOut()` di `Sidebar.astro` |
| Buka/tutup sidebar di desktop | 250ms buka, 200ms tutup, `cubic-bezier(0.32, 0.72, 0, 1)` | `slideEditor()` di `EditorShell.astro` |
| Panah rail berbalik | 200ms `cubic-bezier(0.23, 1, 0.32, 1)` | `.side-rail__chev` |
| Garis aktif Profile/Contact meluncur | 180ms `cubic-bezier(0.645, 0.045, 0.355, 1)` | `.side-tabs::after` |
| Folder explorer dan panahnya | 200ms buka, isinya 150ms tutup, `cubic-bezier(0.23, 1, 0.32, 1)` | `.tree-folder__items`, `.tree-folder__chev` |
| Tab yang diseret | Mengikuti kursor 1:1 tanpa transisi; tab lain menyingkir dan posisi akhirnya 150ms `cubic-bezier(0.23, 1, 0.32, 1)` | `sortableTabs()` di `tabs.js` |
| Tekan tombol ikon | 150ms, `scale(0.97)` | `.icon-btn`, `.side-rail__btn`, `.side-close` |
| Slide in drawer HP | 250ms masuk, 200ms keluar, `cubic-bezier(0.32, 0.72, 0, 1)` | `.editor__sidebar`, `.editor__scrim` |
| Popup gambar | 200ms masuk, 150ms keluar, memudar dan `scale(0.97)` dengan `cubic-bezier(0.23, 1, 0.32, 1)` | `.viewer`, `.viewer__window` |
| Tombol 0 di halaman 404 | Loop 2 detik: ditekan, melompat dan berputar sekali, mendarat, lalu diam. Berhenti saat tidak terlihat. Tanpa tombol jeda <!-- 2026-12-26: "pause nya hilangkan dong" --> | `iso-404.js` |
| Fade panel volume | 150ms `ease` | `.music__vol` |
| Hover dan tekan tombol musik | 150ms, `scale(0.97)` | `.music__btn` |

- **Typewriter mengetik per huruf secara berurutan**, bukan sapuan dan bukan semua kata sekaligus. Ruangnya sudah terisi sejak awal, jadi panel tidak membesar selama mengetik. Kecepatannya sedang.
  <!-- 2026-07-22: "Jadinya tidak membuat space profile dan contact dari kecil ke besar", "terlalu cepat susun 0,75 s gitu lah atau yang menurutmu pas gitu tidak terlalu cepat pun tidak terlalu lambat", "jangan semuanya kata sekaligus di render", "effect typewriting nya bisa cek di website referensi ini https://finethought.com.au/project/arthur-g" -->
- **Typewriter diputar setiap kali berpindah antara Profile dan Contact.** Setelah selesai, teks aslinya dikembalikan ke DOM.
  <!-- 2026-12-26: "ini typewriternya setiap kali berpindah profile dan contact gapapa", menggantikan "sekali per panel" -->
- Typewriter hanya untuk panel sidebar. Isi file tampil langsung.
- **Sidebar punya gerak saat dibuka, ditutup, dan dipakai.**
  <!-- 2026-12-26: "itu sidebarnya tidak punya animasi apa apa ya, coba cek dan terapkan" -->
- Buka/tutup sidebar tidak menganimasikan lebar. Tata letak berubah sekali, lalu `.editor__main` bergeser menutupi atau membuka sidebar, supaya teks tidak dibungkus ulang di setiap frame.
- Pindah tab file, buka file, sorotan file aktif, ganti tema, dan hover tetap instan, karena dipakai berulang.
- Gerak baru yang masuk atau keluar memakai `cubic-bezier(0.23, 1, 0.32, 1)` paling lama 250ms, dan keluar lebih cepat daripada masuk.
- Reduced motion: typewriter, geser sidebar, tab yang menyingkir, garis aktif, folder, panah, dan efek tekan mati. Drawer dan popup gambar hanya memudar. Ilustrasi 404 diam di posisi terbaca. Gerak baru ditambahkan ke blok yang sama di akhir `global.css`.

## 8. State

| State | Perlakuan |
|---|---|
| Kunjungan pertama | `readme.js` terbuka, Profile tampil tanpa typewriter |
| Kembali berkunjung | Tab dan file terakhir dipulihkan |
| Semua tab ditutup | `// no file open` dengan arahan ke Explorer |
| Sidebar tertutup | Hanya rail di desktop, tersembunyi di HP |
| Musik gagal diputar | Tombol kembali ke ikon mati |

## 9. Teks

- Bahasa Inggris, orang pertama, santai, dan lugas.
- Keterangan pendek ditulis sebagai komentar kode: `// a quick introduction`. Komentar tetap harus memberi informasi.
- **Tidak ada tanda pisah "—" di teks mana pun**, termasuk judul, isi proyek, dan hiasan CSS. Pakai koma, titik dua, atau pecah jadi dua kalimat. Tanda "–" juga tidak menjadi penggantinya.
  Alasan: terlihat seperti buatan AI.
  <!-- 2026-07-23: "nah "-" ini bisa dihilangin ga? soalnya kelihatan ai slop banget"; 2026-12-26: "laranagan "—" ini berlaku semuanya" -->
- **Tidak ada titik tengah (U+00B7) sebagai pemisah.** Tulis ulang, atau pisahkan dengan baris.
  Alasan: langsung terlihat seperti buatan AI.
  <!-- aturan global user, 2026-12-17 -->

## 10. Penyimpangan yang diketahui

Ditemukan saat audit 2026-12-26. Jangan ditambah. Perbaiki saat diminta, lalu hapus barisnya.

| Bagian | Keadaan sekarang |
|---|---|
| Logo | Hitam dengan latar transparan, jadi tidak terlihat di bilah tab browser yang gelap. Bentuknya juga sangat mirip logo merek fashion ZARA |
| Penggunaan `style=""` | Jarak dan warna kecil ditulis langsung di `files/*.astro` dan bilah HP |
| Volume di iPhone | iOS tidak mengizinkan halaman mengatur volume, jadi slider di sana tidak berpengaruh |
