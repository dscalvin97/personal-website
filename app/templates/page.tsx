import type { Metadata, ResolvingMetadata } from "next";
import { templates } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { TemplatesPageClient } from "./templates-client";

export async function generateMetadata(
  _props: object,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return pageMetadata(
    {
      title: "Templates",
      description: templates.metaDescription,
      path: "/templates/",
    },
    parent,
  );
}

export default function TemplatesPage() {
  return <TemplatesPageClient />;
}
