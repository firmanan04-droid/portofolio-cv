# Personal Digital CV — Moh Maulana Firmansyah

Website **Personal Digital CV & Portofolio** berbahasa Indonesia yang dibuat untuk memenuhi tugas mata kuliah **Manajemen Jaringan Telekomunikasi** dengan metode *Vibe Coding (AI-Assisted Development)* menggunakan **Google Antigravity**.

> *"Don't Just Create a CV. Build Your Digital Identity!"*

## Deskripsi Proyek

Website ini mempresentasikan profil profesional **Moh Maulana Firmansyah** (Mahasiswa Teknik Telekomunikasi Politeknik Negeri Semarang & *Field Technician Intern*) dalam format antarmuka web modern bergaya **Glassmorphism**. Seluruh konten disusun secara terstruktur mengikuti ketentuan tugas:

1. **Personal Profile** — Nama, peran, foto profil/monogram, ringkasan singkat, kartu telemetri 3D paralaks, serta tombol unduh CV PDF.
2. **About Me (Tentang Saya)** — Minat pada manajemen jaringan & fiber optik, karakter kerja lapangan, dan tujuan karier.
3. **Education (Pendidikan)** — Politeknik Negeri Semarang (Sarjana Terapan Teknik Telekomunikasi, 2023–2027) beserta mata kuliah relevan.
4. **Skills (Keahlian)** — Kemampuan teknis (Field Network Engineering, MikroTik, Cisco Packet Tracer, Fiber Optik OTDR/OLS/OPM, Linux, Ruijie Reyee Cloud, IoT LoRa/MQTT, Web & Database) dan nonteknis (*Soft Skills*), dilengkapi filter kategori interaktif.
5. **Experience (Pengalaman)** — Pengalaman magang industri di **PT Internet Mulia Untuk Negeri (NEXA)** dan pengalaman organisasi sebagai **Kepala Divisi Humas PolinesTV**.
6. **Projects (Hasil Praktikum & Tugas Besar)** — 5 karya praktikum nyata: Website Manajemen Air (MAWAR), Alat Pendeteksi Hujan, Alat Absensi & Deteksi APD Pekerja, Tugas Besar Perancangan Jaringan Komputer (Gedung Sekolah B, Lab Timur, dan Lab Barat Polines), serta Pembangunan Server Linux Debian (Web Server, FTP, DNS) lengkap dengan slot bukti praktikum.
7. **Certificates (Sertifikat)** — 4 sertifikat resmi **Cisco Networking Academy** (*CCNA ENSA*, *CCNA SRWE*, *CCNA ITN*, dan *Linux Unhatched*) lengkap dengan pratinjau PDF interaktif.
8. **Contact (Kontak)** — Kontak profesional yang aman dipublikasikan (email dengan fitur salin cepat, domisili Tembalang Semarang, tautan GitHub/LinkedIn, serta formulir email front-end).

## Fitur Visual & Interaksi

- **Welcome Pinned Horizontal Scroll**: Pembukaan interaktif di bagian awal halaman di mana layar tertahan (*pinned*) sementara deretan tipografi besar bergeser manual mengikuti guliran (*scroll*) pengguna dari kanan ke kiri hingga selesai, lalu memunculkan pernyataan penutup sebelum masuk ke bagian profil.
- **Anime.js Cursor Tracker**: Efek jejak kursor yang halus dan minimal (tanpa menyembunyikan kursor asli serta tanpa label teks pengganggu) dengan animasi *ripple* ringan saat diklik.
- **Multi-Layer Paralaks**: Lapisan grid optik, bentuk abstrak tonal kontras, jalur kurva animasi *Anime.js*, elemen kaca melayang, serta bingkai foto 3D yang merespons gerakan mouse dan scroll.
- **Glassmorphism Modern**: Efek kaca buram berlapis (`backdrop-filter: blur`) dengan palet warna bersih dan kohesif (*Slate-Navy*, *Frosted Silver*, dan aksen tunggal *Ice-Blue*).
- **Responsif & Aksesibel**: Tampilan optimal di desktop maupun smartphone serta menghormati preferensi `prefers-reduced-motion`.

## Teknologi yang Digunakan

- **React 18** (`react`, `react-dom`) — Arsitektur komponen antarmuka pengguna
- **Vite 6** — *Build tool* dan *dev server* modern
- **Anime.js** (`animejs`) — Mesin animasi timeline, stagger filter, paralaks, dan cursor tracker
- **HTML5 & CSS3** — Struktur semantik dan styling Glassmorphism responsif
- **Lucide React** (`lucide-react`) — Ikonografi vektor ringan

## Kustomisasi Sebelum Publikasi

Sebelum mengunggah ke GitHub publik dan men-deploy ke Vercel, Anda dapat menyesuaikan tiga hal berikut:
1. **Foto Profil**: Letakkan foto pribadi Anda yang siap dipublikasikan ke `public/profile.jpg`. Jika file tersebut belum ada, website otomatis menampilkan avatar monogram profesional `MMF`.
2. **Bukti Praktikum**: Simpan foto atau dokumen PDF bukti praktikum Anda ke folder `public/praktikum/`, lalu isi jalur file-nya pada properti `evidenceImage` atau `evidenceFile` di array `projects` dalam `src/data/cvData.js`.
3. **Username GitHub & LinkedIn**: Buka `src/data/cvData.js` pada bagian `contact`, lalu ganti `USERNAME_GITHUB_ANDA` dan `USERNAME_LINKEDIN_ANDA` dengan username akun Anda, serta ubah `githubPlaceholder` dan `linkedinPlaceholder` menjadi `false`.

## Menjalankan Proyek Secara Lokal

Pastikan **Node.js** (v18+) dan **npm** telah terpasang, lalu jalankan perintah berikut di terminal:

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan server pengembangan lokal
npm run dev

# 3. Build versi produksi untuk verifikasi
npm run build
```

## Publikasi ke GitHub & Vercel

```bash
git init
git add .
git commit -m "Initial Personal Digital CV"
git branch -M main
git remote add origin https://github.com/USERNAME/personal-digital-cv.git
git push -u origin main
```

Setelah repository berstatus **Public** di GitHub, hubungkan repository tersebut di [vercel.com](https://vercel.com) (**Add New → Project**). Vercel akan otomatis mendeteksi framework **Vite**, menjalankan `npm run build`, dan menerbitkan website ke domain `.vercel.app`.
