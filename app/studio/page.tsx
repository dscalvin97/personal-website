import type { Metadata, ResolvingMetadata } from "next";
import { studio } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { StudioPageClient } from "./studio-client";

export async function generateMetadata(
  _props: object,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return pageMetadata(
    {
      title: "Studio",
      description: studio.metaDescription,
      path: "/studio/",
    },
    parent,
  );
}

export default function StudioPage() {
  return <StudioPageClient />;
}
