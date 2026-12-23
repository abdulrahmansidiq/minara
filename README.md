# Minara - Penerbangan Eksekutif & Charter Pesawat

Website pemesanan penerbangan eksekutif dan charter jet privat dengan fokus destinasi wisata **Indonesia** serta rute pilihan **Asia Tenggara**. Dibangun menggunakan sistem desain **Lumina Motion** dengan tampilan *Clean SaaS Minimalism* dan *Glassmorphism*.

---

## Fitur Utama

- **Beranda Interaktif (`/`)**
  - *Hero section* dengan widget pemesanan *glassmorphic* (Sekali Jalan / Pulang Pergi, bandara asal & tujuan, tanggal, jumlah penumpang).
  - Pratinjau destinasi populer Indonesia, keunggulan layanan, solusi penerbangan, alur kerja 3 langkah, testimoni klien, tautan unduh aplikasi (App Store & Google Play), FAQ accordion, serta newsletter.
- **Katalog Destinasi (`/destinasi`)**
  - Menampilkan destinasi wisata populer di **Indonesia** (*Bali Ubud*, *Nusa Penida*, *Gunung Bromo*, *Lombok & Sembalun*, *Diamond Beach*, *Gianyar*) dan **Asia Tenggara** (*Singapura*, *Bangkok*, *Kuala Lumpur*).
  - Filter kategori (*Semua*, *Indonesia*, *Asia Tenggara*, *Pulau & Pantai*, *Budaya & Alam*, *Kota Modern*) serta pencarian real-time.
- **Alur Pemesanan 3 Langkah Terintegrasi**
  1. **Detail Penerbangan (`/pesan`)**: Pengaturan bandara keberangkatan/tujuan, jadwal terbang, dan pilihan kelas pesawat (*Light Jet*, *Midsize Jet*, *Heavy Jet*).
  2. **Data Penumpang (`/penumpang`)**: Formulir penumpang utama, opsi tambahan (*Kursi Anak*, *Bagasi Ekstra*, *Akses VIP Lounge & Fast Track*), serta ringkasan estimasi biaya.
  3. **Pembayaran (`/pembayaran`)**: Pilihan metode pembayaran (*Kartu*, *QRIS / VA*, *Apple Pay*), rincian tarif dalam Rupiah, dan modal konfirmasi kode booking.
- **Animasi & Responsivitas**
  - *Scroll reveal* bertahap (`IntersectionObserver`), transisi perpindahan halaman, efek *floating*, dan dukungan `prefers-reduced-motion`.Running build in Washington, D.C., USA (East) – iad1
Build machine configuration: 2 cores, 8 GB
Cloning github.com/abdulrahmansidiq/minara (Branch: main, Commit: 6707845)
Previous build caches not available.
Cloning completed: 1.809s
Running "vercel build"
Vercel CLI 69.7.0
Install
1s
iad1
2 vCPUs
8GB Memory
Installing dependencies...
npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
added 3 packages, and removed 3 packages in 984ms
25 packages are looking for funding
  run `npm fund` for details
npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn install-scripts   esbuild@0.25.12 (postinstall: node install.js)
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
Build
1s
iad1
2 vCPUs
8GB Memory
Running "npm run build"
npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> minara-transport@1.0.0 build
> tsc -b && vite build
sh: line 1: /vercel/build/node_modules/.bin/tsc: Permission denied
Error: [BUILD_UTILS_SPAWN_126] Command "npm run build" exited with 126

---

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3 + `@tailwindcss/forms`
- **Routing:** React Router DOM 6
- **Tipografi & Ikon:** Plus Jakarta Sans, Exo 2 (logo), Material Symbols Outlined

---

## Struktur Proyek

```text
minara/
├── public/
│   └── favicon.png
├── src/
│   ├── assets/
│   │   └── logo.png
│   ├── components/
│   │   ├── BookingStepper.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   └── Reveal.tsx
│   ├── context/
│   │   └── BookingContext.tsx
│   ├── data/
│   │   └── minaraData.ts
│   ├── pages/
│   │   ├── BookJourneyPage.tsx
│   │   ├── DestinationsPage.tsx
│   │   ├── LandingPage.tsx
│   │   ├── PassengerDetailsPage.tsx
│   │   └── PaymentPage.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Menjalankan Secara Lokal

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Jalankan server development:**

   ```bash
   npm run dev
   ```

3. **Build untuk produksi:**

   ```bash
   npm run build
   ```

4. **Pratinjau hasil build:**

   ```bash
   npm run preview
   ```

---

## Deployment (Vercel)

Proyek ini sudah dilengkapi dengan [vercel.json](vercel.json) untuk menangani *client-side routing* React Router agar setiap rute tetap dapat diakses langsung atau saat halaman di-refresh.

---

© 2026 Minara Transport Global.
