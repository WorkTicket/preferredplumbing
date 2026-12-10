import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { sameAs as profileLinks } from "@/data/profiles";
import { serviceAreaTowns, site } from "@/data/site";
import {
  foundingDateValue,
  hunterPersonNode,
  HUNTER_ID,
  ORGANIZATION_ID,
  ronPersonNode,
} from "@/lib/schema";
import { services } from "@/data/services";
import { Barlow_Condensed } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["800"],
  display: "swap",
  preload: false,
  adjustFontFallback: true,
  variable: "--font-barlow-condensed",
});

const description =
  "Preferred Plumbing Solutions — owner-operated plumber in Spirit Lake, ID for repairs, water heaters, radiant heat, and new work. Call 208-290-3889.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Preferred Plumbing Solutions | Spirit Lake Plumber",
    template: "%s | Preferred Plumbing Solutions",
  },
  description,
  keywords: [
    "Preferred Plumbing Solutions",
    "plumber Spirit Lake",
    "plumber North Idaho",
    "plumber Coeur d'Alene",
    "plumber Hayden",
    "plumber Post Falls",
    "plumber Rathdrum",
    "water heater repair",
    "heated driveway Idaho",
    "emergency plumber",
  ],
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Plumbing services",
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: false, address: false, email: false },
  icons: {
    icon: [{ url: "/assets/logo.webp", type: "image/webp" }],
    apple: "/assets/logo.webp",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Preferred Plumbing Solutions | Spirit Lake Plumber",
    description,
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Preferred Plumbing Solutions — plumber in Spirit Lake, Idaho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Preferred Plumbing Solutions | Spirit Lake Plumber",
    description,
    images: ["/og-image.webp"],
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
};

const businessId = `${site.url}/#business`;
const organizationId = ORGANIZATION_ID;
const websiteId = `${site.url}/#website`;
const logoUrl = `${site.url}/assets/preferred-logo-truck.webp`;
const sameAs = profileLinks;
const ron = ronPersonNode();
const foundingDate = foundingDateValue();
const founding = foundingDate ? { foundingDate } : {};
const areaServed = [
  {
    "@type": "AdministrativeArea",
    name: "Kootenai County",
    containedInPlace: { "@type": "State", name: "Idaho" },
  },
  ...serviceAreaTowns.map((town) => ({
    "@type": "City",
    name: town.city,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: town.state,
    },
  })),
  {
    "@type": "City",
    name: "Bayview",
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Idaho",
    },
  },
];
const openingHoursSpecification = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ],
    opens: "07:00",
    closes: "17:00",
  },
];
const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: "Spirit Lake",
  addressRegion: "ID",
  postalCode: "83869",
  addressCountry: "US",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Plumber", "LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": businessId,
      name: site.name,
      alternateName: [
        "Preferred Plumbing",
        "Preferred Plumbing Solutions of Spirit Lake, Idaho",
        "Call Preferred Plumbing",
        "Preferred Plumbing Spirit Lake",
      ],
      description,
      url: site.url,
      logo: logoUrl,
      image: `${site.url}/og-image.webp`,
      telephone: `+1-${site.phone}`,
      priceRange: "$$",
      ...founding,
      address: postalAddress,
      geo: {
        "@type": "GeoCoordinates",
        latitude: 47.9627,
        longitude: -116.8685,
      },
      areaServed,
      openingHoursSpecification,
      parentOrganization: { "@id": organizationId },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: `+1-${site.phone}`,
        areaServed: "US",
        availableLanguage: "English",
        hoursAvailable: openingHoursSpecification[0],
      },
      sameAs,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Plumbing services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            url: `${site.url}/services/${service.slug}/`,
          },
        })),
      },
    },
    {
      "@type": ["Plumber", "LocalBusiness", "Organization"],
      "@id": organizationId,
      name: site.name,
      alternateName: [
        "Preferred Plumbing",
        "Preferred Plumbing Solutions of Spirit Lake, Idaho",
        "Call Preferred Plumbing",
        "Preferred Plumbing Spirit Lake",
      ],
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
      image: `${site.url}/og-image.webp`,
      telephone: `+1-${site.phone}`,
      ...founding,
      address: postalAddress,
      areaServed,
      openingHoursSpecification,
      sameAs,
      founder: { "@id": HUNTER_ID },
      employee: [{ "@id": HUNTER_ID }, ...(ron ? [{ "@id": ron["@id"] }] : [])],
    },
    hunterPersonNode(),
    ...(ron ? [ron] : []),
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: site.url,
      inLanguage: "en-US",
      publisher: { "@id": organizationId },
      mainEntity: { "@id": businessId },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US">
      <head>
        <meta name="theme-color" content="#061c35" />
        <link
          rel="preload"
          as="image"
          href="/assets/lake-480.webp"
          imageSrcSet="/assets/lake-480.webp 1x, /assets/lake-640.webp 2x"
          media="(max-width: 700px)"
          fetchPriority="high"
        />
      </head>
      <body className={`${barlowCondensed.variable} antialiased`}>
        <JsonLd data={localBusinessSchema} />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
