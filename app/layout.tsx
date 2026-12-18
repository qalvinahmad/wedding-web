import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Custom Local Fonts
const lucyRose = localFont({
  src: "../public/font/LucyRosePERSONAL-Regular.otf",
  variable: "--font-lucy-rose",
  display: "swap",
  weight: "400",
});

// Cormorant Garamond via next/font/google: self-hosted at build time and subset to Latin
// (the full TTF we used to ship was 650 KB and blocked the first paint).
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: "400",
});

// Google Font for CTA/Buttons
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  // Only the weights the UI uses (font-medium, font-semibold); not needed for the
  // first paint, so it is not preloaded.
  weight: ["500", "600"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://weddin.my.id"),
  title: "Nafa & Ali Wedding",
  description: "The Wedding of Nafa & Ali - 27 Juli 2025",
  openGraph: {
    title: "Nafa & Ali Wedding",
    description: "Join us in celebrating our special day - 27 Juli 2025",
    type: "website",
    locale: "id_ID",
    url: "/",
    images: [{ url: "/images/hero-bg.jpg", alt: "Nafa & Ali Wedding" }],
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${lucyRose.variable} ${cormorant.variable} ${poppins.variable}`}>
      <body className={cormorant.className}>
        {children}
      </body>
    </html>
  );
}
