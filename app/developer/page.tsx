import type { Metadata, ResolvingMetadata } from "next";
import { developer } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { DeveloperPageClient } from "./developer-client";

export async function generateMetadata(
  _props: object,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return pageMetadata(
    {
      title: "Software",
      description: developer.metaDescription,
      path: "/developer/",
    },
    parent,
  );
}

export default function DeveloperPage() {
  return <DeveloperPageClient />;
}
