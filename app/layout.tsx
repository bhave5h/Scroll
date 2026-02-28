import type { Metadata } from "next";
import { Antonio, Archivo_Narrow } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

// Configure Next.js font optimization for Antonio (Headings)
const fontAntonio = Antonio({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-antonio", // Creates CSS variable for Tailwind
});

// Configure Next.js font optimization for Archivo Narrow (Body)
const fontArchivo = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-archivo", // Creates CSS variable for Tailwind
});

export const metadata: Metadata = {
  title: "BIGTOPSOCIAL | Modern Social Media Agency",
  description: "Bold ideas. Bigger impact. We rebuild perception.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${fontAntonio.variable} ${fontArchivo.variable} antialiased bg-brand-white text-brand-black min-h-screen flex flex-col`}
      >
        <SmoothScroll>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
