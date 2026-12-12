# PantryPilot

Aplikasi manajemen inventaris bahan makanan rumah tangga berbasis AI (Bahasa Indonesia) menggunakan Next.js App Router, Supabase, dan Gemini API.

## Persyaratan Lingkungan

Salin `.env.example` menjadi `.env.local` dan lengkapi variabel berikut:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (khusus server)
- `GEMINI_API_KEY` (khusus server)
- `GEMINI_MODEL` (default: `gemini-3.1-flash`)
- `NEXT_PUBLIC_APP_URL` (default: `http://localhost:3000`)

## Perintah Pengembangan

```bash
npm run dev
npm run build
npm run lint
npm run test
```

## Migrasi Database

Skema awal PostgreSQL, RLS, trigger `updated_at`, dan bucket privat `ingredient-images` tersedia di `supabase/migrations/0001_initial_schema.sql`.
