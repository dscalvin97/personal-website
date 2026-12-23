import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { ReactiveField } from "@/components/reactive-field";
import { home, profile, roles, shared } from "@/lib/content";

// Instrument Serif dropped: the locked colophon names only mono + sans
// (Leo's ruling, carried as risk 2 in discussions/2026-10-23-redesign-intent.md).
const schibsted = Schibsted_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const description =
  profile.summary || profile.headline || home.lede;

export const metadata: Metadata = {
  metadataBase: new URL("https://calvin.makes.fyi"),
  title: {
    default: shared.brandName,
    template: `%s · ${shared.brandName}`,
  },
  description,
  applicationName: shared.brandName,
  authors: [{ name: profile.name, url: profile.links.website }],
  creator: profile.name,
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    siteName: shared.brandName,
    title: shared.brandName,
    description,
    locale: "en_IN",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: shared.brandName,
    description,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0c110e",
};

// Derived from content so a role change doesn't leave stale structured data.
const currentRole = roles[0];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.links.website,
  email: `mailto:${profile.email}`,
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
  sameAs: [
    profile.links.linkedin,
    profile.links.github,
    profile.links.gumroad,
  ],
};

// Pre-paint: apply saved field and theme preferences before first paint so
// users never see a flash of dots or the wrong theme (inline, no hydration).
const bootScript = `try{if(localStorage.getItem("cf-field")==="0")document.documentElement.classList.add("no-field");if(localStorage.getItem("cf-theme")==="light"){document.documentElement.dataset.theme="light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#f4f0e6")}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} ${mono.variable}`}>
      <body className="min-h-screen">
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-accent-ink"
        >
          Skip to content
        </a>
        <ReactiveField />
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
