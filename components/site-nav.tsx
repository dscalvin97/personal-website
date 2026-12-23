"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  applyPreviewPage,
  useCmsPreview,
} from "@/components/cms-preview";
import { shared as baseShared } from "@/lib/content";

type Shared = typeof baseShared;

export function useSharedDraft(): Shared {
  const preview = useCmsPreview();
  return applyPreviewPage(
    baseShared,
    preview.payload,
    "shared",
    preview.nonce
  );
}

/**
 * NAV 3, revised for the workshop-ledger direction: the status line is
 * a real shell prompt (wordmark + lowercase mono links), not a boxed
 * widget. Descriptors moved out of the bar; they belong to each page's
 * own lede. The fake `online` indicator is gone.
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
    <header className="site-head">
      <div className="shell">
        <Link href="/" className="brand">
          <span className="mark">$</span> calvin.makes
          <span className="tld">.fyi</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="nav-list">
            {(shared.nav || []).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="nav-link"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
