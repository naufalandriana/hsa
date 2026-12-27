import type { Metadata } from "next";
import { Archivo, Source_Serif_4 } from "next/font/google";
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
  title: "PT. Helau Sukses Abadi | Your Industrial Logistics Partner",
  description:
    "Solusi logistik terintegrasi: freight forwarding, kepabeanan, pergudangan, dan distribusi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`scroll-smooth ${archivo.variable} ${sourceSerif.variable}`}>
      <body className="bg-iv text-d font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
