import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GrowPath Digital",
    short_name: "GrowPath",
    description:
      "Integrated growth systems for professional services firms - Full-stack development, lead generation, and AI automation",
    start_url: "/",
    display: "standalone",
    background_color: "#F9FAFB",
    theme_color: "#0C2340",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    categories: ["business", "productivity", "marketing"],
    orientation: "portrait-primary",
  };
}
