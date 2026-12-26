import type { Metadata } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.brandName} | Industrial Welding Machines, Angle Grinders & Air Compressors`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "BOSSWELD",
    "bossweld.in",
    "welding machines India",
    "welding machine Saharanpur",
    "ARC welding machine",
    "MMA welding machine",
    "angle grinder India",
    "air compressor India",
    "industrial power tools",
    "BW-G15",
    "BW-801",
    "BW-2550",
    "MMA-315i",
    "MMA-250i",
    "ARC-355T",
    "ARC-265T",
    "ARC-315T",
    "BW-265T",
    "Ambala Road Saharanpur welding machine",
  ],
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} | Industrial Welding Machines & Power Tools`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.domain,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} | Industrial Welding Machines & Power Tools`,
    description: SITE_CONFIG.description,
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
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${baseUrl}/#organization`,
        name: SITE_CONFIG.brandName,
        url: baseUrl,
        description: SITE_CONFIG.description,
        image: `${baseUrl}/images/hero-welding.jpg`,
        email: SITE_CONFIG.contact.emailDisplay,
        telephone: "+91-9719008072",
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONFIG.contact.streetAddress,
          addressLocality: SITE_CONFIG.contact.city,
          addressRegion: SITE_CONFIG.contact.state,
          postalCode: SITE_CONFIG.contact.postalCode,
          addressCountry: SITE_CONFIG.contact.country,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-9719008072",
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-9719093009",
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-7009367272",
            contactType: "technical support",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-7466007272",
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
        ],
        hasMap: SITE_CONFIG.contact.googleMapsDirectionsUrl,
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: SITE_CONFIG.brandName,
        publisher: { "@id": `${baseUrl}/#organization` },
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${baseUrl}/products?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html
      lang={SITE_CONFIG.language}
      className={`${inter.variable} ${barlowCondensed.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased bg-white text-[#111317]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
