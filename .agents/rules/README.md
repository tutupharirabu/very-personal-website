# Very Personal Website: Agent Rules

Aturan yang mengikat semua agent di repo ini, melengkapi `AGENTS.md` dan `.agents/steering/**`. Kalau bertentangan, ikuti `engineering-rules.md` §Rule precedence.

| File | Kapan dibaca |
|---|---|
| `engineering-rules.md` | Setiap task |
| `design-rules.md` | Menyentuh UI, gerak, atau teks |
| `security-rules.md` | Menyentuh `set:html`, URL, storage, data pribadi, atau dependensi |

`description` dan `globs` di frontmatter membuat omp menampilkan aturan ini otomatis. Agent lain menemukannya lewat `AGENTS.md`.

## Skills routing

Pilih satu skill yang paling khusus. Tabel ini titik awal, bukan daftar larangan.

| Tugas | Skill |
|---|---|
| Penyebab bug belum jelas | `investigate-first` |
| Perbaikan bug terarah | `surgical-patch` |
| Fitur baru | `lean-build` |
| Refactor tanpa mengubah perilaku | `safe-refactor` |
| Validasi akhir | `verify-and-stop` |
| Review kode | `code-review-expert` |
| Audit UI/UX | `21st-ui-review`, `emil-ui-review` |
| Keyboard, fokus, dan ARIA tab atau tree | `better-accessibility` |
| Tipografi | `emil-typography` |
| Warna, kontras, token | `emil-color`, `better-colors` |
| Me-review perubahan gerak | `emil-review-animations` |
| Mengaudit gerak yang ada | `emil-improve-animations` |
| Membuat gerak | `emil-animate` |
| Drawer dan sentuhan di HP | `emil-mobile-native`, `emil-gestures` |
| Performa dan skor Lighthouse | `web-perf`, `emil-performance` |
| Menulis ulang teks | `better-writing`, `emil-unslop-writing` |
| Mencatat koreksi desain dari user | `emil-learn-taste` |

## Agents routing

| Agent | Kapan dipakai |
|---|---|
| `scout` | Lokasi kode belum diketahui |
| `ui-ux-expert` | Desain, implementasi, dan review UI |
| `task` | Implementasi multi-langkah |
| `sonic` | Perubahan mekanis dengan hasil yang sudah pasti |
| `reviewer` | Review perubahan sebelum commit |
| `qa-verifier` | Uji di browser |

Saat mendelegasikan, beri setiap agent file yang tidak beririsan. `global.css` dan `EditorShell.astro` dipakai semua layar, jadi hanya satu pemilik per putaran. Agent utama menjalankan build dan uji browser terakhir.
