import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Aertheris — Sites web & solutions digitales",
  description:
    "Startup tech orientée résultats : création de sites web, solutions digitales BTP/immobilier et outils d'estimation de devis.",
  icons: {
    icon: [{ url: "/ae.jpeg", type: "image/jpeg" }],
    shortcut: [{ url: "/ae.jpeg", type: "image/jpeg" }],
    apple: [{ url: "/ae.jpeg", type: "image/jpeg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${syne.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
