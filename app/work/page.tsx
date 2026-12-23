import type { Metadata } from "next";

// /work merged into /developer (confirmed structural decision).
// Static export can't send a real 301 (redirects() is unsupported
// under output:"export" — Next 16 static-exports doc), so this stub
// emits the same 0-delay meta refresh Next itself emits for
// permanentRedirect(), with a visible fallback link for no-JS.
export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "/developer/" },
  robots: { index: false },
};

export default function WorkPage() {
  return (
    <main id="main" data-zone="work">
      <meta httpEquiv="refresh" content="0;url=/developer/" />
      <div className="shell page-head">
        <p className="eyebrow">moved</p>
        <h1 className="page-title">Work lives under Software now.</h1>
        <p className="page-lede">
          Roles, education, highlights, and the full timeline are on the{" "}
          <a href="/developer/" className="link">
            software page
          </a>
          .
        </p>
      </div>
    </main>
  );
}
