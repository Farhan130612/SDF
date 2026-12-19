import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingScrollTop } from "@/components/FloatingScrollTop";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { getSiteData } from "@/lib/content";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sdftrust.org"),
  title: {
    default: "Sustainable Development Foundation (SDF) | Health, Livelihood, Education, Delhi",
    template: "%s | Sustainable Development Foundation (SDF)",
  },
  description:
    "Sustainable Development Foundation works with women and communities across health, education, agriculture and livelihoods to build self-reliant, sustainable futures in India.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.sdftrust.org",
    siteName: "Sustainable Development Foundation (SDF)",
    title: "Sustainable Development Foundation (SDF) | Health, Livelihood, Education, Delhi",
    description:
      "Autonomous Indian not-for-profit registered in 2014 working across eight sustainable development programme areas with a special focus on women.",
    images: [
      {
        url: "/images/sdf/millets-climate-crops.webp",
        width: 1600,
        height: 900,
        alt: "Woman farmer tending green millet crops in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sustainable Development Foundation (SDF)",
    description:
      "Autonomous, registered Indian not-for-profit bridging gaps in education, livelihood, and health across India.",
    images: ["/images/sdf/millets-climate-crops.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = getSiteData();
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.organisation.fullName,
    alternateName: site.organisation.shortName,
    url: "https://www.sdftrust.org",
    foundingDate: "2014-09-16",
    description: site.organisation.focus,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Dwarka More, Sector-15, Dwarka",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110059",
      addressCountry: "IN",
    },
    sameAs: [site.organisation.instagram.url],
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="flex min-h-screen flex-col bg-page text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <ScrollProgressBar />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingScrollTop />
      </body>
    </html>
  );
}
