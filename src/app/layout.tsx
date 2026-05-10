import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sami Küçükoğlu | Backend Developer",
  description:
    "Linux, backend sistemleri, self-hosted servisler ve performans odaklı yazılım geliştirme üzerine çalışan bir geliştirici.",
  keywords: [
    "Backend Developer",
    "Linux",
    "Python",
    "FastAPI",
    "Self-Hosted",
    "Docker",
  ],
  authors: [{ name: "Sami Küçükoğlu" }],
  openGraph: {
    title: "Sami Küçükoğlu | Backend Developer",
    description:
      "Linux, backend sistemleri, self-hosted servisler ve performans odaklı yazılım geliştirme.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
