import type { Metadata } from "next";
import { Archivo, Source_Serif_4 } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  axes: ["wdth"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PT. Helau Sukses Abadi | Freight & Logistics Partner",
  description:
    "Integrated logistics solutions: freight forwarding, customs clearance, warehousing, and distribution across Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${sourceSerif.variable}`}>
      <body className="bg-iv text-d font-sans antialiased overflow-x-hidden">
        <SmoothScroll />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}