import type { Metadata, ResolvingMetadata } from "next";
import { shared } from "@/lib/content";

// Per-route Open Graph + Twitter fields.
//
// Next replaces nested metadata objects wholesale: "metadata with nested
// fields such as openGraph … defined in an earlier segment are overwritten by
// the last segment to define them" (generate-metadata docs). The root layout
// therefore only states the *home* values, and a route that sets only
// `title`/`description`/`alternates` still ships og:title, og:description and
// og:url of the homepage — so every shared link to /studio/ or /craft/
// previews as /. Each route runs its own metadata through here instead.
//
// `parent` is passed straight through so the file-based images
// (app/opengraph-image.png + .alt.txt, resolved at the root segment) survive:
// an explicit `openGraph` on the leaf would otherwise drop og:image,
// og:image:alt, og:image:width/height and the twitter equivalents, because
// the whole nested object is replaced rather than merged.
export async function pageMetadata(
  {
    /** Page title segment; the layout's `%s · Calvin Dsouza` template applies. */
    title,
    description,
    /** Absolute path on this origin, trailing slash, e.g. "/studio/". */
    path,
  }: {
    title: string;
    description: string;
    path: string;
  },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const fullTitle = `${title} · ${shared.brandName}`;
  const inherited = await parent;
  const images = inherited.openGraph?.images;
  const twitterImages = inherited.twitter?.images;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: shared.brandName,
      locale: "en_IN",
      title: fullTitle,
      description,
      url: path,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(twitterImages ? { images: twitterImages } : {}),
    },
  };
}
