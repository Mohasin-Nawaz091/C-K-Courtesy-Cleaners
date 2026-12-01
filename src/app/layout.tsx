import type { Metadata } from "next";
import Script from "next/script";
import { DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { business } from "@/lib/business";
import { buildSiteSchemas } from "@/lib/seo";

const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
});
const sans = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.website),
  title: {
    default: "C&K Courtesy Cleaners | Dry Cleaning & Wet Cleaning in South Surrey, BC",
    template: "%s | C&K Courtesy Cleaners",
  },
  description:
    "Looking for dry cleaning in South Surrey? C&K Courtesy Cleaners offers 100% water-based wet cleaning, shirt care, formal wear, coats and comforter cleaning serving South Surrey, Surrey, and White Rock, BC.",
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
  openGraph: {
    title: "C&K Courtesy Cleaners | Dry Cleaning & Wet Cleaning in South Surrey, BC",
    description:
      "A fresher approach to caring for your clothes. Professional wet cleaning and garment care in South Surrey, Surrey, and White Rock, BC.",
    type: "website",
    locale: "en_CA",
    siteName: business.name,
    url: `${business.website}/`,
    images: [
      {
        url: business.heroImage,
        width: 1200,
        height: 630,
        alt: business.heroImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "C&K Courtesy Cleaners | Dry Cleaning & Wet Cleaning in South Surrey, BC",
    description:
      "Professional wet cleaning, shirt care, formal wear and bedding cleaning at Windsor Square in South Surrey, BC.",
    images: [business.heroImage],
  },
  ...(business.googleSiteVerification
    ? { verification: { google: business.googleSiteVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body className={`${display.variable} ${sans.variable}`}>
        <JsonLd data={buildSiteSchemas()} />
        <Header />
        <main>{children}</main>
        <Footer />
        {business.gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${business.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${business.gaMeasurementId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
