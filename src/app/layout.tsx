import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PantryPilot — Manajemen Inventaris Dapur Berbasis AI",
  description:
    "Aplikasi manajemen inventaris bahan makanan rumah tangga berbasis AI untuk identifikasi bahan, pemantauan kedaluwarsa, dan rekomendasi resep.",
  openGraph: {
    title: "PantryPilot — Manajemen Inventaris Dapur Berbasis AI",
    description:
      "Aplikasi manajemen inventaris bahan makanan rumah tangga berbasis AI untuk identifikasi bahan, pemantauan kedaluwarsa, dan rekomendasi resep.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "PantryPilot — Manajemen Inventaris Dapur Berbasis AI",
    description:
      "Aplikasi manajemen inventaris bahan makanan rumah tangga berbasis AI untuk identifikasi bahan, pemantauan kedaluwarsa, dan rekomendasi resep.",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
