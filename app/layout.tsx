import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { home, profile, roles, shared, siteMeta } from "@/lib/content";

// Ledger Grid: one sans for everything, one mono strictly for data
// columns (years, tags, index numbers, the meta bar). Both self-hosted
// at build by next/font — no runtime CDN requests. The variables are
// distinct from the --font-* theme tokens, so nothing is
// self-referential.
const sans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const description = profile.summary || profile.headline || home.lede;

export const metadata: Metadata = {
  metadataBase: new URL("https://calvin.makes.fyi"),
  title: {
    default: siteMeta.title,
    template: `%s · ${shared.brandName}`,
  },
  description,
  verification: { google: "WIo7iOa7h6ko_LWYZ6Bf3h7cSRPrRQ2w68DE_Txu3v0" },
  applicationName: shared.brandName,
  authors: [{ name: profile.name, url: profile.links.website }],
  creator: profile.name,
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    siteName: shared.brandName,
    title: siteMeta.title,
    description,
    locale: "en_IN",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description,
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

// Derived from content so a role change doesn't leave stale structured data.
const currentRole = roles[0];

// Two entities, one identity: the WebSite names the publisher so search
// engines can tie the site to the person instead of guessing. sameAs lists
// only the identity profiles that are actually linked from the site
// (content/profile.json → linkedin, github); profile.links.website is the
// entity's own url, not a sameAs, and the dormant gumroad field is left out
// because nothing on the site points at it.
const personId = `${profile.links.website}#person`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: profile.name,
  url: profile.links.website,
  // Bare address: schema.org's Person.email is an EmailAddress, and a
  // "mailto:" prefix is not one. The address is already public in the
  // footer, so nothing new ships to the client.
  email: profile.email,
  jobTitle: currentRole?.title,
  worksFor: currentRole
    ? {
        "@type": "Organization",
        name: currentRole.company,
        ...(currentRole.href ? { url: currentRole.href } : {}),
      }
    : undefined,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
  sameAs: [profile.links.linkedin, profile.links.github],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: shared.brandName,
  url: profile.links.website,
  inLanguage: "en",
  publisher: { "@id": personId },
};

// Server-rendered <script type="application/ld+json"> only — no client JS,
// valid under output:"export". `<` is escaped because JSON.stringify output
// is not safe to drop raw into an HTML script block.
const jsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(websiteJsonLd) }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteNav />
        <div className="field">
          <div className="metabar">
            <span>
              {profile.location} <span className="rail-sep">·</span> IST{" "}
              <span className="rail-sep">·</span> Open to interesting work
            </span>
            <span>
              calvin.makes.fyi <span className="rail-sep">·</span> Updated{" "}
              {siteMeta.updatedAt}
            </span>
          </div>
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
