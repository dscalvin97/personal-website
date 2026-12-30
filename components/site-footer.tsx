import { home, profile, shared, siteMeta } from "@/lib/content";

/**
 * Footer: tagline, elsewhere links (home.links), honest disclosure
 * line, updated stamp. Quiet hairline row — no CTA block.
 */
export function SiteFooter() {
  const ext = {
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;

  return (
    <footer className="site-foot">
      <div className="foot-row">
        <span className="foot-tagline">{shared.tagline}</span>
        <ul className="foot-links">
          {(home.links || []).map((item) =>
            item.external ? (
              <li key={item.href}>
                <a href={item.href} {...ext}>
                  {item.label}
                </a>
              </li>
            ) : (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            )
          )}
        </ul>
        <span className="foot-stamp">Updated {siteMeta.updatedAt}</span>
      </div>
      <p className="foot-note">
        No cookies. Cookieless page analytics. No newsletter pop-up. Set in
        Geist and Geist Mono,{" "}
        <a href="https://nextjs.org" {...ext}>
          built with Next.js
        </a>
        .{" "}
        <a href="https://github.com/dscalvin97/personal-website" {...ext}>
          source
        </a>{" "}
        · <a href="/sitemap.xml">sitemap</a> ·{" "}
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
    </footer>
  );
}
