import type { MetadataRoute } from "next";
import { profile, shared } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: shared.brandName,
    short_name: "calvin.makes",
    description: profile.summary,
    start_url: "/",
    display: "standalone",
    background_color: "#0c110e",
    theme_color: "#0c110e",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

// Required under output:"export" (build-time check in Next 16).
export const dynamic = "force-static";
