import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BikeCursor from "@/components/BikeCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bikecraft — Taller de Bicicletas en Santiago",
  description:
    "Reparación, personalización, venta y arriendo de bicicletas en Santiago, Chile. Taller especializado en bicicletas urbanas, de ruta y gravel.",
  keywords: [
    "bicicletas Santiago",
    "taller bicicletas",
    "reparación bicicletas",
    "personalización bicicletas",
    "gravel",
    "urbana",
    "bikecraft",
  ],
  authors: [{ name: "Bikecraft" }],
  openGraph: {
    type: "website",
    locale: "es_CL",
    title: "Bikecraft — Taller de Bicicletas en Santiago",
    description:
      "Reparación, personalización, venta y arriendo de bicicletas en Santiago, Chile.",
    siteName: "Bikecraft",
    images: [
      {
        url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Bikecraft",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bikecraft — Taller de Bicicletas en Santiago",
    description:
      "Reparación, personalización, venta y arriendo de bicicletas en Santiago.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="bg-brand-black text-brand-ink antialiased">
        <BikeCursor />
        {children}
      </body>
    </html>
  );
}
