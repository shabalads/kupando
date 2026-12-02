import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kupando",
    short_name: "Kupando",
    description: "Porovnání nákupního košíku v Česku a Bavorsku.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#E0204A",
    orientation: "portrait-primary",
    lang: "cs",
    icons: [{ src: "/logo.png", sizes: "2000x2000", type: "image/png", purpose: "any" }],
  };
}
