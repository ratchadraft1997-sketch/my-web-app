import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "เที่ยวนครนายก - Nakhon Nayok Trip",
    short_name: "เที่ยวนครนายก",
    description: "แอปพลิเคชันแนะนำสถานที่ท่องเที่ยวและวางแผนทริปจังหวัดนครนายก",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f6f9fd",
    theme_color: "#f6f9fd",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
