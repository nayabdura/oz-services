import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import StickyMobileCTA from "@/components/StickyMobileCTA";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ozservices.org"),
  title: {
    default: "Oz Services Group | Professional Auto Repair in Orlando, FL",
    template: "%s | Oz Services Group",
  },
  description:
    "Oz Services Group is Orlando's trusted automobile repair and maintenance shop with 15+ years of experience. Expert mechanics, flat-rate pricing, and 5000+ satisfied customers. Call (407) 793-8143.",
  keywords: [
    "auto repair Orlando",
    "mechanic near me",
    "car repair Orlando FL",
    "automobile maintenance",
    "Oz Services Group",
    "oil change Orlando",
    "brake repair Orlando",
    "engine repair Florida",
  ],
  authors: [{ name: "Oz Services Group" }],
  creator: "Oz Services Group",
  publisher: "Oz Services Group",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.ozservices.org",
    siteName: "Oz Services Group",
    title: "Oz Services Group | Professional Auto Repair in Orlando, FL",
    description:
      "Orlando's trusted automobile repair shop. 15+ years experience, 5000+ satisfied customers, flat-rate pricing. Expert mechanics for all makes and models.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Oz Services Group - Professional Auto Repair Orlando FL",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oz Services Group | Professional Auto Repair in Orlando, FL",
    description:
      "Orlando's trusted automobile repair shop. 15+ years experience, flat-rate pricing. Call (407) 793-8143.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.ozservices.org",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Oz Services Group",
  description:
    "Professional automobile repair and maintenance services in Orlando, FL. Expert mechanics, flat-rate pricing, 15+ years experience.",
  url: "https://www.ozservices.org",
  telephone: "+14077938143",
  email: "info@ozservices.org",
  foundingDate: "2009",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Orlando",
    addressLocality: "Orlando",
    addressRegion: "FL",
    postalCode: "32801",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.5383,
    longitude: -81.3792,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "15:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "287",
    bestRating: "5",
  },
  sameAs: ["https://www.ozservices.org"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0a0a0f" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
