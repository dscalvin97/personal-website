"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { applyPreviewPage, useCmsPreview } from "@/components/cms-preview";
import { profile, shared as baseShared } from "@/lib/content";

type Shared = typeof baseShared;

export function useSharedDraft(): Shared {
  const preview = useCmsPreview();
  return applyPreviewPage(baseShared, preview.payload, "shared", preview.nonce);
}

/**
 * Identity rail (Ledger Grid): wordmark, role line, described nav,
 * contact status. Fixed on ≥1024px; collapses to a static header
 * with a wrapping label nav below that (CSS in globals.css).
 */
export function SiteNav() {
  const shared = useSharedDraft();
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    const base = href.replace(/\/$/, "");
    return pathname === base || pathname === `${base}/`;
  };

  return (
    <header className="rail">
      <Link href="/" className="rail-mark">
        {shared.brandName}
      </Link>
      <p className="rail-role">{profile.headline}</p>

      <nav className="rail-nav" aria-label="Practices">
        <ul>
          {(shared.nav || []).map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                <span className="rail-label">{item.label}</span>
                <span className="rail-desc">{item.descriptor}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="rail-status">
        {profile.location}
        <br />
        <span className="rail-sep">IST</span>
        <br />
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <br />
        {(shared.footerLinks || []).map((item, i) => {
          const external = /^https?:/.test(item.href);
          const download = "download" in item ? item.download : undefined;
          return (
            <span key={item.href}>
              {i > 0 ? <span className="rail-sep"> · </span> : null}
              <a
                href={item.href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                {...(download ? { download } : {})}
              >
                {item.label}
              </a>
            </span>
          );
        })}
      </div>
    </header>
  );
}
