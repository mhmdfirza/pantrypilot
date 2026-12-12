import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <p className="font-mono text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Halaman yang Anda cari belum tersedia atau telah dipindahkan.
      </p>
      <Link href="/" className={buttonVariants({ className: "mt-6" })}>
        Kembali ke Beranda
      </Link>
    </main>
  );
}
