"use client";

import {
  PreviewBanner,
  applyPreviewPage,
  draftDetail,
  draftLabel,
  useCmsPreview,
} from "@/components/cms-preview";
import { IndexRow, PageHeader, Section, SpecList } from "@/components/page-parts";
import { studio as baseStudio } from "@/lib/content";

function asSpecList(value: unknown): { k: string; v: string }[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((row) => {
      if (row && typeof row === "object") {
        const o = row as { k?: unknown; v?: unknown };
        return { k: String(o.k ?? ""), v: String(o.v ?? "") };
      }
      return null;
    })
    .filter((r): r is { k: string; v: string } => !!r && (!!r.k || !!r.v));
}

function renderHtml(html: string) {
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * /studio — same ledger shell: header, portfolio row out to BlendKit,
 * practice spec list, selected work as index rows, related links.
 */
export function StudioPageClient() {
  const preview = useCmsPreview();
  const c = preview.payload?.collection;
  const s = applyPreviewPage(baseStudio, preview.payload, "studio", preview.nonce);

  return (
    <>
      {preview.mode && c === "studio" ? (
        <PreviewBanner
          label={draftLabel(preview.payload)}
          detail={draftDetail(preview.payload)}
        />
      ) : null}
      <main id="main" data-zone="studio">
        <div className="page">
          <PageHeader index={s.index} eyebrow={s.eyebrow} title={s.title} lede={s.lede} />

          <Section
            id="portfolio"
            label={s.portfolioLabel}
            note={
              s.blendkitUrl ? (
                <a
                  href={s.blendkitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.blendkitLabel}
                </a>
              ) : undefined
            }
          >
            <div className="prose">
              <p>{renderHtml(s.portfolioHtml)}</p>
            </div>
            <div className="index mt-6">
              <IndexRow
                n={s.portfolioCard?.n}
                title={s.portfolioCard?.title}
                tag={s.portfolioCard?.meta}
                blurb={s.portfolioCard?.body}
                href={s.blendkitUrl}
              />
            </div>
          </Section>

          <Section id="practice" label={s.practiceLabel}>
            <SpecList items={asSpecList(s.practice)} />
          </Section>

          <Section
            id="selected"
            label={s.selectedLabel}
            note={`${String((s.selected || []).length).padStart(2, "0")} entries`}
          >
            <div className="index">
              {(s.selected || []).map((item) => (
                <IndexRow
                  key={item.n}
                  n={item.n}
                  title={item.title}
                  tag={item.meta}
                  blurb={item.body}
                  href={item.href}
                />
              ))}
            </div>
          </Section>

          <Section id="related" label={s.relatedLabel}>
            <div className="prose">
              <p>{renderHtml(s.relatedHtml)}</p>
            </div>
          </Section>
        </div>
      </main>
    </>
  );
}
