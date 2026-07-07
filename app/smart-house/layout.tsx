import type { Metadata } from "next";
import { SITE_CONFIG } from "../lib/site-config";

const title = "Maison Intelligente & Domotique à Garoua — Aertheris Smart House";
const description =
  "Construction et rénovation de maisons intelligentes au Cameroun : domotique, sécurité connectée, gestion énergétique solaire et suivi de chantier à distance.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/smart-house",
  },
  openGraph: {
    type: "website",
    url: `${SITE_CONFIG.url}/smart-house`,
    siteName: "Aertheris",
    title,
    description,
    images: [{ url: "/ae.jpeg", width: 512, height: 512, alt: "Aertheris Smart House" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/ae.jpeg"],
  },
};

export default function SmartHouseLayout({ children }: { children: React.ReactNode }) {
  return children;
}
