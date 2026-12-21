# WEB SAQU

Struktur dasar proyek web menggunakan **React**, **JavaScript**, **Vite**, **React Router**, dan **Tailwind CSS v4**.

## Struktur Folder

```text
WEB-SAQU/
├── public/                 # Aset statis publik (favicon, robots.txt, dll.)
├── src/
│   ├── assets/             # Gambar, font, atau ikon lokal yang di-import di kode
│   │   └── images/
│   ├── components/
│   │   ├── common/         # Komponen UI reusable (Button, Container, Card, dll.)
│   │   ├── layout/         # Kerangka halaman (MainLayout, Navbar, Footer)
│   │   └── sections/       # Bagian/section halaman (HeroSection, dll.)
│   ├── context/            # State global menggunakan React Context
│   ├── data/               # Data statis / konfigurasi menu & konten awal
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Halaman utama sesuai route
│   ├── routes/             # Konfigurasi routing aplikasi
│   ├── services/           # Integrasi API / HTTP client
│   ├── styles/             # Stylesheet global & konfigurasi tema Tailwind
│   ├── utils/              # Fungsi helper (formatter, validator, dll.)
│   ├── App.jsx             # Root component
│   └── main.jsx            # Entry point aplikasi
├── .env.example            # Contoh environment variables
├── index.html              # Template HTML Vite
├── jsconfig.json           # Alias path `@/*` untuk editor
├── package.json            # Dependencies & npm scripts
└── vite.config.js          # Konfigurasi Vite + React + Tailwind CSS
```

## Menjalankan Proyek

```bash
npm install
npm run dev
```

## Build Produksi

```bash
npm run build
npm run preview
```

## Deploy ke GitHub Pages

Push ke branch `main` akan menjalankan workflow GitHub Actions dan menerbitkan
folder `dist` ke GitHub Pages. Workflow juga menyiapkan fallback `404.html`
agar route React Router dapat dibuka langsung. Atur **Settings > Pages > Build
and deployment > Source** ke **GitHub Actions**, lalu set custom domain ke
`saqu.or.id`. File `public/CNAME` akan disalin ke `dist/CNAME` saat build.

Untuk apex domain, DNS perlu mengarah ke GitHub Pages melalui A records
`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, dan
`185.199.111.153`. Tunggu hingga DNS dan sertifikat HTTPS selesai aktif.

Jika fitur Gemini atau metadata YouTube diperlukan, deploy endpoint serverless
di folder `api/` secara terpisah. Atur repository variable `VITE_API_BASE_URL`
ke URL dasar endpoint tersebut (contoh: `https://<domain-api>/api`) dan set
environment variable backend `CORS_ALLOWED_ORIGIN` ke
`https://saqu.or.id`. Untuk fitur konten/admin berbasis
Supabase, atur repository variables `VITE_SUPABASE_URL` dan
`VITE_SUPABASE_ANON_KEY`; gunakan anon key dengan kebijakan RLS yang sesuai.
Jangan masukkan `GEMINI_API_KEY` ke variable `VITE_*` atau ke build frontend;
konfigurasikan hanya di environment backend.
