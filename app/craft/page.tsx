import type { Metadata, ResolvingMetadata } from "next";
import { craft } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { CraftPageClient } from "./craft-client";

export async function generateMetadata(
  _props: object,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return pageMetadata(
    {
      title: "Crochet",
      description: craft.metaDescription,
      path: "/craft/",
    },
    parent,
  );
}

export default function CraftPage() {
  return <CraftPageClient />;
}
