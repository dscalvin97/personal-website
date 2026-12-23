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

type TemplateItem = {
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  repo: string;
  useUrl: string;
  stack: string[];
  meta?: string;
};

function asItems(value: unknown): TemplateItem[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (t): t is TemplateItem =>
        !!t && typeof t === "object" && typeof (t as TemplateItem).name === "string"
    )
    .map((t) => ({
      ...t,
      stack: Array.isArray(t.stack)
        ? t.stack
            .map((s) =>
              typeof s === "string" ? s : String((s as { item?: string })?.item ?? "")
            )
            .filter(Boolean)
        : [],
    }));
}

export function TemplatesPageClient() {
  const preview = useCmsPreview();
  const c = preview.payload?.collection;
  const t = applyPreviewPage(baseTemplates, preview.payload, "templates", preview.nonce);
  const items = asItems(t.items);

  return (
    <>
      {preview.mode && c === "templates" ? (
        <PreviewBanner
          label={draftLabel(preview.payload)}
          detail={draftDetail(preview.payload)}
        />
      ) : null}
      <main id="main" data-zone="templates">
        <PageHeader
          index={t.index}
          eyebrow={t.eyebrow}
          title={t.title}
          lede={t.lede}
        />

        <Section label={t.catalogLabel}>
          <div className="template-list">
            {items.map((item, i) => (
              <article key={item.name} className="template-entry">
                {item.image ? (
                  <a
                    href={item.useUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="template-shot"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width={1200}
                      height={630}
                      loading="lazy"
                    />
                  </a>
                ) : null}
                <div className="template-body">
                  <div className="template-title-row">
                    <h3 className="template-name">
                      <span className="template-n">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item.name}
                    </h3>
                    <span className="meta">
                      {[...item.stack, item.meta].filter(Boolean).join(" · ")}
                    </span>
                  </div>
                  <p className="template-tagline">{item.tagline}</p>
                  {item.description ? (
                    <p className="template-desc">{item.description}</p>
                  ) : null}
                  <div className="template-links">
                    <a
                      href={item.useUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      use_template ↗
                    </a>
                    <a href={item.repo} target="_blank" rel="noopener noreferrer">
                      view_repo ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section label={t.ctaLabel}>
          <div className="measure">
            <p>
              <span dangerouslySetInnerHTML={{ __html: t.ctaHtml }} />
            </p>
          </div>
        </Section>

        <Section label={t.moreLabel}>
          <div className="measure">
            <p>
              <span dangerouslySetInnerHTML={{ __html: t.moreHtml }} />
            </p>
          </div>
        </Section>
      </main>
    </>
  );
}
