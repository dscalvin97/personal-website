import type { Metadata, ResolvingMetadata } from "next";
import { profile, workPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// /work merged into /developer (confirmed structural decision).
// Static export can't send a real 301 (redirects() is unsupported
// under output:"export" — Next 16 static-exports doc), so this stub
// emits the same 0-delay meta refresh Next itself emits for
// permanentRedirect(), with a visible fallback link for no-JS.
// The OG/Twitter block points at the canonical target too, so the
// stub never advertises itself (or the home URL) as the shared page.
export async function generateMetadata(
  _props: object,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return {
    ...(await pageMetadata(
      {
        title: "Work",
        description: profile.summary,
        path: "/developer/",
      },
      parent,
    )),
    robots: { index: false },
  };
}

export default function WorkPage() {
  return (
    <main id="main" data-zone="work">
      <meta httpEquiv="refresh" content="0;url=/developer/" />
      <div className="page">
        <p className="page-index">
          {workPage.index} <span aria-hidden="true">·</span> {workPage.eyebrow}
        </p>
        <h1 className="page-title">{workPage.title}</h1>
        <p className="page-lede">{workPage.lede}</p>
        <div className="page-actions">
          <a className="btn btn-primary" href="/developer/">
            Software page
          </a>
          <a
            className="btn btn-quiet"
            href={profile.resumePdf}
            download="Calvin-Dsouza-Resume.pdf"
          >
            {workPage.resumeLabel}
          </a>
        </div>
      </div>
    </main>
  );
}
