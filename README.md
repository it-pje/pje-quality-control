# PJE Quality Control

Platform terpadu untuk mengelola data quality control dengan mudah. Upload, track, dan analisis semua data QC Anda dalam satu tempat.

## Fitur Utama

- **Real-Time Tracking**: Monitor data quality control secara real-time dengan update instan
- **Easy Reporting**: Generate laporan dan analitik komprehensif dengan beberapa klik
- **Team Collaboration**: Kolaborasi dengan anggota tim secara seamless pada tugas QC
- **User Authentication**: Sign up dan login dengan email dan password
- **Dashboard**: Dashboard intuitif untuk mengelola semua data QC Anda

## Tech Stack

- **Frontend**: Next.js 15 dengan TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Authentication)
- **Authentication**: Supabase Auth dengan email/password

## Instalasi

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Setup

1. Clone repository ini
```bash
git clone <repository-url>
cd primajaya-qc
```

2. Install dependencies
```bash
npm install
```

3. Setup environment variables
Buat file `.env.local` di root directory dengan konfigurasi Supabase:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Jalankan development server
```bash
npm run dev
```

5. Buka browser dan akses http://localhost:3000

## Struktur Project

```
primajaya-qc/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Global styles
│   ├── login/
│   │   └── page.tsx        # Login page
│   ├── signup/
│   │   └── page.tsx        # Sign up page
│   └── dashboard/
│       └── page.tsx        # Dashboard page
├── lib/
│   └── supabase.ts         # Supabase client
├── public/                 # Static files
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Halaman-Halaman

### Landing Page (/)
Halaman utama dengan informasi tentang platform dan fitur-fitur utama.

### Sign Up (/signup)
Halaman untuk membuat akun baru dengan email dan password.

### Login (/login)
Halaman untuk login dengan email dan password yang sudah terdaftar.

### Dashboard (/dashboard)
Dashboard untuk user yang sudah login. Menampilkan:
- Statistik QC records
- Daftar QC records terbaru
- Quick actions untuk menambah record, generate report, export data
- Fitur-fitur utama platform

## Fitur Authentication

### Sign Up
- User dapat membuat akun baru dengan email dan password
- Password harus minimal 6 karakter
- Konfirmasi password harus sesuai
- Email harus unik

### Login
- User dapat login dengan email dan password
- Session akan disimpan di browser
- User akan diarahkan ke dashboard setelah login berhasil

### Logout
- User dapat logout dari dashboard
- Session akan dihapus dan user akan diarahkan ke landing page

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email VARCHAR(255) NOT NULL UNIQUE,
  full_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### QC Records Table
```sql
CREATE TABLE qc_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  product_name VARCHAR(255),
  status VARCHAR(50),
  result VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Row Level Security (RLS)

Semua tabel menggunakan RLS untuk memastikan user hanya dapat mengakses data mereka sendiri:

- Users dapat membaca profil mereka sendiri
- Users dapat membaca QC records mereka sendiri
- Users dapat membuat, update, dan delete QC records mereka sendiri

## Development

### Build
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint
```bash
npm run lint
```

## Deployment

Project ini dapat di-deploy ke berbagai platform seperti:
- Vercel (recommended untuk Next.js)
- Netlify
- AWS
- Google Cloud
- Heroku

### Deploy ke Vercel

1. Push code ke GitHub
2. Connect repository ke Vercel
3. Set environment variables di Vercel dashboard
4. Deploy

## Kontribusi

Silakan buat pull request untuk kontribusi.

## License

MIT

