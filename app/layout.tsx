import type { Metadata } from "next";
import { Cormorant_Garamond, Mulish } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const mulish = Mulish({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mulish",
  display: "swap",
});

/**
 * Every page refreshes within 15 minutes of an edit being published in Studio.
 * Set here rather than per page because the footer, on every page, reads Sanity.
 */
export const revalidate = 900;

export const metadata: Metadata = {
  title: {
    default: "The Dandelion – Colonels’ Jungle Resort | Western Ghats, Karnataka",
    template: "%s | The Dandelion – Colonels’ Jungle Resort",
  },
  description:
    "A jungle resort on the fringes of Dandeli forest in the Western Ghats. Cottages, huts, pool, guided nature walks, and wildlife — near Ramnagar, Belgavi, Karnataka.",
  metadataBase: new URL("https://www.thedandelion.in"),
  // "./" resolves against each page's own path, so every page gets its own
  // canonical URL (without query strings such as ad-tracking parameters).
  alternates: { canonical: "./" },
  openGraph: {
    title: "The Dandelion – Colonels’ Jungle Resort",
    description:
      "A jungle retreat on the fringes of Dandeli forest — cottages, huts, guided walks, wildlife, and warm hospitality near Ramnagar, Karnataka.",
    url: "https://www.thedandelion.in",
    siteName: "The Dandelion – Colonels’ Jungle Resort",
    images: [
      {
        url: "https://www.thedandelion.in/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "The Dandelion – Colonels’ Jungle Resort, Dandeli, Western Ghats",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Dandelion – Colonels’ Jungle Resort",
    description:
      "A jungle retreat on the fringes of Dandeli forest — cottages, huts, guided walks, wildlife, and warm hospitality near Ramnagar, Karnataka.",
    images: ["https://www.thedandelion.in/og-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "The Dandelion – Colonels’ Jungle Resort",
  url: "https://www.thedandelion.in",
  description:
    "A jungle resort on the fringes of Dandeli forest in the Western Ghats, on the Bangalore - Goa Highway, near Ramnagar, Belgavi, Karnataka. About 60 km from Belagavi and Dharwad, roughly 1.5 hours by road, and about 2 hours from Hubballi.",
  telephone: "+91-7764006404",
  address: {
    "@type": "PostalAddress",
    addressLocality: "near Ramnagar",
    addressRegion: "Belgavi district, Karnataka",
    addressCountry: "IN",
  },
  amenityFeature: [
    "Swimming Pool",
    "Jacuzzi",
    "Restaurant",
    "Guided Nature Walks",
    "Birdwatching",
    "Barbeque",
  ].map((name) => ({ "@type": "LocationFeatureSpecification", name })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${mulish.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-body text-brown-body bg-cream">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <GoogleAnalytics gaId="G-3YSTT1N5GT" />
        {/* Google Ads tag: stores the ad click ID on thedandelion.in so the
            Bolt Direct Booking conversion on booking.thedandelion.in is attributed. */}
        <Script id="google-ads-config" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('config', 'AW-11093625243');`}
        </Script>
      </body>
    </html>
  );
}
