"use client";

import {
  PreviewBanner,
  applyPreviewPage,
  draftDetail,
  draftLabel,
  useCmsPreview,
} from "@/components/cms-preview";
import { PageHeader, Section } from "@/components/page-parts";
import { templates as baseTemplates } from "@/lib/content";

function renderHtml(html: string) {
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * /templates — the catalog as a ledger: real preview shot in a
 * hairline frame, one entry per row of facts, clone instructions
 * as prose. No canvas, no fake entries.
 */
export function TemplatesPageClient() {
  const preview = useCmsPreview();
  const c = preview.payload?.collection;
  const t = applyPreviewPage(
    baseTemplates,
    preview.payload,
    "templates",
    preview.nonce
  );
  const items = t.items || [];

  return (
    <>
      {preview.mode && c === "templates" ? (
        <PreviewBanner
          label={draftLabel(preview.payload)}
          detail={draftDetail(preview.payload)}
        />
      ) : null}
      <main id="main" data-zone="templates">
        <div className="page">
          <PageHeader index={t.index} eyebrow={t.eyebrow} title={t.title} lede={t.lede} />

          <Section
            id="catalog"
            label={t.catalogLabel}
            note={`${String(items.length).padStart(2, "0")} ${
              items.length === 1 ? "entry" : "entries"
            }`}
          >
            {items.map((item) => (
              <article key={item.name} className="catalog-item">
                <div className="shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={1200}
                    height={630}
                  />
                </div>
                <div>
                  <h3 className="catalog-name">{item.name}</h3>
                  <p className="catalog-tagline">{item.tagline}</p>
                  <p className="catalog-desc">{item.description}</p>
                  <p className="catalog-meta">
                    {(item.stack || []).join("  ·  ")}
                    <br />
                    {item.meta}
                  </p>
                  <div className="catalog-actions">
                    <a
                      className="btn btn-primary"
                      href={item.useUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Use this template
                    </a>
                    <a
                      className="btn btn-quiet"
                      href={item.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Repository
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </Section>

          <Section id="using-one" label={t.ctaLabel}>
            <div className="prose">
              <p>{renderHtml(t.ctaHtml)}</p>
            </div>
          </Section>

          <Section id="more" label={t.moreLabel}>
            <div className="prose">
              <p>{renderHtml(t.moreHtml)}</p>
            </div>
          </Section>
        </div>
      </main>
    </>
  );
}
