import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "./lib/site-config";

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const title = "Aertheris — Sites web & solutions digitales BTP/Immobilier";
const description =
  "Startup tech orientée résultats : création de sites web, solutions digitales BTP/immobilier et maisons intelligentes (Smart House) à Garoua, Cameroun.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: title,
    template: "%s — Aertheris",
  },
  description,
  keywords: [
    "site web BTP Cameroun",
    "site web immobilier Cameroun",
    "maison intelligente Cameroun",
    "domotique Garoua",
    "création site web Garoua",
    "smart house Cameroun",
  ],
  authors: [{ name: "Aertheris" }],
  icons: {
    icon: [{ url: "/ae.jpeg", type: "image/jpeg" }],
    shortcut: [{ url: "/ae.jpeg", type: "image/jpeg" }],
    apple: [{ url: "/ae.jpeg", type: "image/jpeg" }],
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_CONFIG.url,
    siteName: "Aertheris",
    title,
    description,
    // TODO: remplacez par une vraie image de partage 1200x630 dans /public (ex: /og-image.jpg)
    images: [{ url: "/ae.jpeg", width: 512, height: 512, alt: "Aertheris" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/ae.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// JSON-LD LocalBusiness : aide Google à comprendre l'activité, la zone
// géographique et les coordonnées (utile pour la recherche locale / Maps).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Aertheris",
  description,
  url: SITE_CONFIG.url,
  email: SITE_CONFIG.email,
  telephone: `+${SITE_CONFIG.whatsappNumberIntl}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE_CONFIG.city,
    addressCountry: "CM",
  },
  sameAs: [SITE_CONFIG.social.linkedin, SITE_CONFIG.social.instagram, SITE_CONFIG.social.facebook],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${sora.variable} ${dmSans.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}

