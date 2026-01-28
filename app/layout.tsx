import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Light Vanguard Font
import "./globals.css";
import { ScrollToTop } from "@/components/scroll-to-top";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Notaría 71 CDMX - Legal Excellence",
  description: "Certeza Jurídica, Legado y Confianza. Servicios notariales de alta gama en la Ciudad de México.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased`}>
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
