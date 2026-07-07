import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Autorise l'optimisation next/image pour les visuels encore hébergés sur Unsplash.
    // ⚠️ À terme, remplacez ces images par vos propres photos (voir README-AMELIORATIONS.md)
    // et vous pourrez supprimer ce bloc remotePatterns.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
