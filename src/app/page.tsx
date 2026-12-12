import Link from "next/link";
import { Camera, ChefHat, Clock, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  {
    index: "01",
    title: "Scan Bahan dengan Kamera",
    description:
      "Unggah atau potret isi kulkas maupun meja dapur. Sistem mengidentifikasi jenis bahan dan estimasi jumlah untuk Anda tinjau sebelum disimpan.",
    icon: Camera,
  },
  {
    index: "02",
    title: "Pantau Tanggal Kedaluwarsa",
    description:
      "Kelompokkan bahan berdasarkan status segar, segera habis, atau kedaluwarsa secara otomatis agar tidak ada bahan makanan yang terbuang.",
    icon: Clock,
  },
  {
    index: "03",
    title: "Rekomendasi Resep Praktis",
    description:
      "Dapatkan ide masakan rumahan Indonesia dari bahan yang masih layak pakai, lengkap dengan daftar bahan yang belum tersedia.",
    icon: ChefHat,
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: "Langkah 1",
    label: "Catat atau Scan Bahan",
    detail:
      "Tambahkan bahan makanan secara manual atau melalui pengenalan gambar AI dengan konfirmasi pengguna.",
  },
  {
    step: "Langkah 2",
    label: "Kelola Stok & Kedaluwarsa",
    detail:
      "Perbarui jumlah stok, cari berdasarkan kategori, dan pantau bahan yang mendekati tanggal kedaluwarsa.",
  },
  {
    step: "Langkah 3",
    label: "Masak dari Stok Tersedia",
    detail:
      "Pilih preferensi waktu masak dan porsi untuk menghasilkan resep terstruktur dari bahan yang masih segar.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="font-display text-xl font-bold tracking-tight text-foreground whitespace-nowrap shrink-0"
          >
            PantryPilot
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex"
          >
            <a
              href="#fitur"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-foreground"
            >
              Fitur Utama
            </a>
            <a
              href="#cara-kerja"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-foreground"
            >
              Alur Kerja
            </a>
            <a
              href="#keamanan"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-foreground"
            >
              Keamanan Data
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="#cara-kerja"
              className={cn(
                buttonVariants({ size: "sm" }),
                "whitespace-nowrap shrink-0"
              )}
            >
              Lihat Alur Kerja
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-sm font-medium text-primary">
                  Manajemen Dapur Rumah Tangga · Bahasa Indonesia
                </p>
                <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight text-balance text-foreground sm:text-5xl">
                  Kelola bahan makanan dapur, pantau kedaluwarsa, dan temukan
                  resep harian.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                  PantryPilot membantu mahasiswa, profesional muda, dan keluarga
                  kecil mencatat stok kulkas, mengenali bahan dari foto, serta
                  mengurangi makanan terbuang sebelum tanggal kedaluwarsa.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#fitur" className={cn(buttonVariants({ size: "lg" }))}>
                  Jelajahi Fitur MVP
                </a>
                <a
                  href="#keamanan"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" })
                  )}
                >
                  Arsitektur & Keamanan
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <h2 className="text-base font-semibold text-foreground">
                  Contoh Ringkasan Stok Dapur
                </h2>
                <span className="font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap shrink-0">
                  4 bahan aktif
                </span>
              </div>

              <ul className="divide-y divide-border">
                <li className="flex items-center justify-between py-3.5">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Telur ayam
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Telur · Segar
                    </p>
                  </div>
                  <div className="text-right font-mono text-xs text-foreground tabular-nums">
                    <p>6 pcs</p>
                    <p className="text-muted-foreground">2026-12-20</p>
                  </div>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <div>
                    <p className="text-sm font-medium text-foreground">Tomat</p>
                    <p className="text-xs text-amber-700">
                      Sayuran · Segera habis
                    </p>
                  </div>
                  <div className="text-right font-mono text-xs text-foreground tabular-nums">
                    <p>4 pcs</p>
                    <p className="text-amber-700">2026-12-14</p>
                  </div>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Susu UHT
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Susu & Olahan · Segar
                    </p>
                  </div>
                  <div className="text-right font-mono text-xs text-foreground tabular-nums">
                    <p>1 liter</p>
                    <p className="text-muted-foreground">2026-12-28</p>
                  </div>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Bayam hijau
                    </p>
                    <p className="text-xs text-destructive">
                      Sayuran · Kedaluwarsa
                    </p>
                  </div>
                  <div className="text-right font-mono text-xs text-foreground tabular-nums">
                    <p>1 pack</p>
                    <p className="text-destructive">2026-12-10</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section
          id="fitur"
          className="border-t border-border bg-card py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Tiga Kemampuan Inti PantryPilot
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Dirancang ringkas untuk kebutuhan dapur sehari-hari tanpa
                konfigurasi rumit.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.index}
                    className="flex flex-col justify-between rounded-xl border border-border bg-background p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
                          {item.index}
                        </span>
                        <Icon
                          className="h-5 w-5 text-primary"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="cara-kerja"
          className="border-t border-border py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Alur Penggunaan yang Terverifikasi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Setiap data dari kamera maupun rekomendasi resep selalu melalui
                validasi skema dan konfirmasi pengguna.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <p className="text-xs font-medium text-primary">
                    {item.step}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="keamanan"
          className="border-t border-border bg-card py-14 sm:py-16"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Isolasi Data & Validasi Server</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-foreground">
                Setiap pantry dilindungi Row Level Security
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Kredensial AI dan akses service role berjalan eksklusif di
                server. Foto bahan disimpan pada bucket privat dan hanya dapat
                diakses oleh pemilik pantry.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="#fitur"
                className={cn(buttonVariants({ variant: "outline" }))}
              >
                Kembali ke Atas
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <p>PantryPilot · Inventaris Bahan Makanan Rumah Tangga</p>
          <p>Next.js App Router · Supabase · Gemini API</p>
        </div>
      </footer>
    </div>
  );
}
