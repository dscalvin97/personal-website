"use client";

import {
  PreviewBanner,
  applyPreviewPage,
  draftCollection,
  draftDetail,
  draftLabel,
  useCmsPreview,
} from "@/components/cms-preview";
import { IndexRow, Section } from "@/components/page-parts";
import {
  home as baseHome,
} from "@/lib/content";

function renderHtml(html: string) {
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * Home (Ledger Grid): oversized wordmark, lede, the master index as
 * hairline rows, then the currently block. Everything from content.
 */
export function HomePageClient() {
  const preview = useCmsPreview();
  const c = draftCollection(preview.payload);

  const home = applyPreviewPage(baseHome, preview.payload, "home", preview.nonce);

  const index = home.index || [];

  return (
    <>
      {preview.mode && (c === "home" || c === "shared" || c === "profile") ? (
        <PreviewBanner
          label={draftLabel(preview.payload)}
          detail={draftDetail(preview.payload)}
        />
      ) : null}
      <main id="main" data-zone="home">
        <div className="page">
          <header>
            <h1 className="display">
              {home.nameFirst} {home.nameLast}
            </h1>
            <p className="home-lede">{home.lede}</p>
          </header>

          <Section
            id="index"
            label={home.indexTitle}
            note={`${String(index.length).padStart(2, "0")} entries`}
          >
            <div className="index">
              {index.map((item) => (
                <IndexRow
                  key={item.href}
                  n={item.n}
                  title={item.title}
                  tag={item.meta}
                  blurb={item.blurb}
                  href={item.href}
                />
              ))}
            </div>
          </Section>

          <Section id="currently" label={home.currentlyTitle}>
            <div className="prose">
              <p>{renderHtml(home.currentlyHtml)}</p>
              <p>{renderHtml(home.currentlyHtml2)}</p>
            </div>
          </Section>
        </div>
      </main>
    </>
  );
}
