import type { Metadata } from "next";
import { DM_Sans, Lora } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BUSINESS, SITE_URL } from "@/lib/business";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} — ${BUSINESS.subtitle} à ${BUSINESS.city} (49)`,
    template: `%s | ${BUSINESS.name} — ${BUSINESS.subtitle}`,
  },
  description: `Artisan plaquiste, jointoyeur et menuisier certifié RGE à ${BUSINESS.city}. Cloisons, isolation, portes et portails. Note Google 5/5 (9 avis).`,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: `${BUSINESS.name} — ${BUSINESS.subtitle}`,
    title: `${BUSINESS.name} — ${BUSINESS.subtitle} à ${BUSINESS.city}`,
    description: `Plaquiste, jointoyeur et menuisier certifié RGE à ${BUSINESS.city} (49160). Contact : ${BUSINESS.phoneDisplay}.`,
    images: [
      {
        url: "/images/hero-platrerie-bois.jpg",
        width: 1200,
        height: 900,
        alt: "Illustration d'ambiance enduit plâtre chaud et huisserie en chêne",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: `${BUSINESS.name} - ${BUSINESS.subtitle}`,
  legalName: BUSINESS.legalName,
  description:
    "Artisan plaquiste, jointoyeur et menuisier certifié RGE à Longué-Jumelles : cloisons, doublage, travaux d'isolation, portes et portails.",
  url: SITE_URL,
  telephone: "+33678877435",
  email: BUSINESS.email,
  image: `${SITE_URL}/images/hero-platrerie-bois.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.addressStreet,
    addressLocality: BUSINESS.city,
    postalCode: BUSINESS.postalCode,
    addressRegion: "Pays de la Loire",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.geo.latitude,
    longitude: BUSINESS.geo.longitude,
  },
  hasMap: BUSINESS.googleMapsUrl,
  sameAs: [BUSINESS.facebookUrl],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "19:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating.value,
    reviewCount: BUSINESS.rating.count,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${lora.variable}`}>
      <body className="flex min-h-screen flex-col font-sans text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
