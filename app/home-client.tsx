"use client";

import Link from "next/link";
import { CommandButton } from "@/components/command-button";
import { DirRow } from "@/components/page-parts";
import {
  PreviewBanner,
  applyPreviewPage,
  draftCollection,
  draftDetail,
  draftLabel,
  useCmsPreview,
} from "@/components/cms-preview";
import { home as baseHome, profile as baseProfile } from "@/lib/content";

function asText(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    const o = value as { item?: unknown; text?: unknown; k?: unknown; v?: unknown };
    return String(o.item ?? o.text ?? o.k ?? "");
  }
  return String(value);
}

function renderHtml(html: string) {
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function HomePageClient() {
  const preview = useCmsPreview();
  const c = draftCollection(preview.payload);

  const home = applyPreviewPage(baseHome, preview.payload, "home", preview.nonce);
  const profile = applyPreviewPage(baseProfile, preview.payload, "profile", preview.nonce);

  type HomeLink = {
    label: string;
    href: string;
    external?: boolean;
    download?: string;
  };
  const links: HomeLink[] = home.links?.length
    ? home.links
    : [
        { label: "LinkedIn", href: profile.links.linkedin, external: true },
        { label: "GitHub", href: profile.links.github, external: true },
      ];

  const index = home.index || [];
  const toneFor = (href: string) => {
    if (href.startsWith("/developer")) return "developer";
    if (href.startsWith("/studio")) return "studio";
    if (href.startsWith("/craft")) return "craft";
    if (href.startsWith("/templates")) return "templates";
    return undefined;
  };

  return (
    <>
      {preview.mode && (c === "home" || c === "shared" || c === "profile") ? (
        <PreviewBanner
          label={draftLabel(preview.payload)}
          detail={draftDetail(preview.payload)}
        />
      ) : null}
      <main id="main" data-zone="home">
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy enter">
              <p className="eyebrow">{asText(home.meta)}</p>
              <h1 className="display">
                {asText(home.nameFirst)}
                <span>{asText(home.nameLast)}</span>
              </h1>
              <p className="lede">{asText(home.lede)}</p>
              <div className="hero-actions">
                <CommandButton command="get_cv" />
                <CommandButton command="shop_patterns" />
                <CommandButton command="mail_calvin" />
                <CommandButton command="copy_email" />
              </div>
              <div className="hero-links">
                {links.map((link) => {
                  if (link.external) {
                    return (
                      <a
                        key={asText(link.label)}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {asText(link.label)}
                      </a>
                    );
                  }
                  if (link.download) {
                    return (
                      <a
                        key={asText(link.label)}
                        href={link.href}
                        download={link.download}
                      >
                        {asText(link.label)}
                      </a>
                    );
                  }
                  return (
                    <Link key={asText(link.label)} href={link.href}>
                      {asText(link.label)}
                    </Link>
                  );
                })}
              </div>
            </div>

            <aside className="hero-rail enter" aria-label="At a glance">
              <div className="card">
                <div className="card-line">
                  <span className="prompt">$</span>whoami
                </div>
                <p className="card-out">{profile.name}</p>
                <div className="card-line">
                  <span className="prompt">$</span>location
                </div>
                <p className="card-out muted">{profile.location}</p>
                <div className="card-line">
                  <span className="prompt">$</span>links
                </div>
                <div className="card-links">
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin
                  </a>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github
                  </a>
                  <a
                    href={profile.links.gumroad}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    gumroad
                  </a>
                </div>
              </div>

              <div className="diff" aria-label="What this is, and what it is not">
                <p className="diff-head">~/about --diff</p>
                <div className="add">+ software that works on a Tuesday</div>
                <div className="add">
                  + 100k+ training images, rendered and captioned
                </div>
                <div className="add">+ crochet patterns with no filler</div>
                <div className="del">- a hero shot of someone else&apos;s MacBook</div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section">
          <div className="shell">
            <div className="section-head">
              <h2 className="section-label">{asText(home.indexTitle)}</h2>
              <div className="tick-rule" aria-hidden="true" />
              <span className="section-count">
                {String(index.length).padStart(2, "0")}
              </span>
            </div>
            <div className="ledger">
              {index.map((item) => (
                <DirRow
                  key={item.href}
                  kind="dir"
                  n={asText(item.n)}
                  name={asText(item.title)}
                  size={asText(item.meta)}
                  blurb={asText(item.blurb)}
                  href={item.href}
                  tone={toneFor(item.href)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="shell">
            <div className="section-head">
              <h2 className="section-label">{asText(home.currentlyTitle)}</h2>
              <div className="tick-rule" aria-hidden="true" />
            </div>
            <div className="measure">
              <p>{renderHtml(home.currentlyHtml)}</p>
              <p>{renderHtml(home.currentlyHtml2)}</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
