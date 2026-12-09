# Website CV Pontiselly (Tailwind)

Website CV dan portofolio dengan **Tailwind CSS (lewat CDN)** dan JavaScript biasa. Tidak perlu install Node.js atau build apa pun: tinggal upload ke GitHub.

Palet warna: Navy `#0F2340` · Biru korporat `#1F4E79` · Teal `#2A9D8F` · Latar `#F5F7FA` · Biru es `#E6EDF5`

## Isi folder

| File | Fungsi |
|---|---|
| `data.js` | **Semua data kamu ada di sini.** Cukup edit file ini. |
| `index.html` | Kerangka halaman + pengaturan Tailwind (warna & font di blok `@theme`). |
| `script.js` | Mengisi halaman dari `data.js`. Class Tailwind untuk kartu, tombol, dan tag ada di sini. |
| `assets/` | Tempat foto profil, screenshot project, dan CV PDF. |

## Cara edit

1. Buka `data.js`, ganti dengan data kamu.
2. Taruh foto di `assets/` (misalnya `assets/foto.jpg`), lalu tulis `foto: "assets/foto.jpg"` di `data.js`. Untuk screenshot project, isi `gambar: "assets/nama.png"`.
3. Ganti `<title>` dan `<meta>` di bagian atas `index.html`.
4. Buka `index.html` di browser untuk melihat hasilnya. Perlu koneksi internet karena Tailwind dan font dimuat dari CDN.

CV PDF sudah ada di `assets/CV-Pontiselly.pdf` untuk tombol **Download CV**. Kalau CV diperbarui, timpa saja file itu dengan nama yang sama.

Foto ada di `assets/foto.jpg`, gambar project di `assets/project/`, dan logo perusahaan di `assets/logo/`. Untuk mengganti, timpa file dengan nama yang sama atau ubah path-nya di `data.js`.

Bagian yang dikosongkan (misalnya `pengalaman: []`) otomatis disembunyikan.

### Ganti warna

Di `index.html`, cari blok `@theme`:

```css
--color-teal: #2A9D8F;
```

Ganti kode warnanya, maka semua class seperti `bg-teal`, `text-teal`, dan `ring-teal` ikut berubah.

### Rekomendasi editor

- **VS Code** + extension **Tailwind CSS IntelliSense** (auto-complete nama class) + **Live Server** (preview otomatis saat save).
- Atau **github.dev**: buka repo kamu di GitHub lalu tekan tombol `.` di keyboard.

## Cara pasang di GitHub Pages

1. Buat repository baru bernama **`username.github.io`** (ganti `username` dengan username GitHub kamu), pilih **Public**.
2. Klik **Add file → Upload files**, seret semua file + folder `assets`, lalu **Commit changes**.
3. Buka **Settings → Pages** → *Source*: **Deploy from a branch**, branch **main**, folder **/ (root)** → **Save**.
4. Tunggu 1–2 menit, lalu buka **https://username.github.io**.

Lewat terminal:

```bash
git init
git add .
git commit -m "Website CV pertama"
git branch -M main
git remote add origin https://github.com/username/username.github.io.git
git push -u origin main
```

## Fitur

- Responsive (HP, tablet, laptop)
- Mode terang/gelap, otomatis mengikuti pengaturan perangkat
- Navbar transparan yang jadi solid saat di-scroll
- Animasi muncul saat di-scroll
- Filter project per kategori (Infographic / Dashboard / Analysis)
- Bagian Awards & Certifications
- Bisa dicetak jadi PDF: **Ctrl+P → Simpan sebagai PDF**

## Catatan

Tailwind lewat CDN memproses class di browser, jadi pemuatan pertama sedikit lebih lambat. Untuk website CV, ini masih aman. Kalau nanti mau versi yang lebih ringan, kamu bisa pindah ke Tailwind CLI atau Astro yang memakai proses build.
