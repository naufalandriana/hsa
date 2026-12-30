import type { Metadata } from "next";
import { Archivo, Source_Serif_4 } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";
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
  metadataBase: new URL("https://hesukalogistics.com"),
  title: "PT Helau Sukses Abadi | HSA Logistics - Freight Forwarding Indonesia",
  description:
    "PT Helau Sukses Abadi provides freight forwarding, PPJK customs clearance, warehousing, distribution, and industrial logistics solutions in Indonesia.",
  alternates: {
    canonical: "https://hesukalogistics.com",
  },
  openGraph: {
    title: "PT Helau Sukses Abadi | HSA Logistics - Freight Forwarding Indonesia",
    description:
      "PT Helau Sukses Abadi provides freight forwarding, PPJK customs clearance, warehousing, distribution, and industrial logistics solutions in Indonesia.",
    url: "https://hesukalogistics.com",
    siteName: "HSA Logistics",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    type: "website",
    images: [
      {
        url: "/images/hero.webp",
        width: 1200,
        height: 630,
        alt: "HSA Logistics freight forwarding and industrial logistics in Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Helau Sukses Abadi | HSA Logistics - Freight Forwarding Indonesia",
    description:
      "PT Helau Sukses Abadi provides freight forwarding, PPJK customs clearance, warehousing, distribution, and industrial logistics solutions in Indonesia.",
    images: ["/images/hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "logistics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${sourceSerif.variable}`}>
      <body className="bg-iv text-d font-sans antialiased overflow-x-hidden">
        <JsonLd />
        <SmoothScroll />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}