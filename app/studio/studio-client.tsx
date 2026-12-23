"use client";

import {
  PreviewBanner,
  applyPreviewPage,
  draftDetail,
  draftLabel,
  useCmsPreview,
} from "@/components/cms-preview";
import { CommandButton } from "@/components/command-button";
import { DirRow, PageHeader, Section, SpecList } from "@/components/page-parts";
import { studio as baseStudio } from "@/lib/content";

function asText(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    const o = value as { item?: unknown; text?: unknown; k?: unknown; v?: unknown };
    return String(o.item ?? o.text ?? o.k ?? "");
  }
  return String(value);
}

function asSpecList(value: unknown): { k: string; v: string }[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((row) => {
      if (row && typeof row === "object") {
        const o = row as { k?: unknown; v?: unknown; item?: unknown; text?: unknown };
        return {
          k: asText(o.k ?? o.item ?? o.text),
          v: asText(o.v ?? o.text ?? ""),
        };
      }
      return null;
    })
    .filter((r): r is { k: string; v: string } => !!r && (!!r.k || !!r.v));
}

function renderHtml(html: string) {
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * /studio — reading-column rhythm, directory rows for the index,
 * no canvases in this build.
 */
export function StudioPageClient() {
  const preview = useCmsPreview();
  const c = preview.payload?.collection;
  const s = applyPreviewPage(baseStudio, preview.payload, "studio", preview.nonce);
  const blendkit = s.blendkitUrl;

  return (
    <>
      {preview.mode && c === "studio" ? (
        <PreviewBanner
          label={draftLabel(preview.payload)}
          detail={draftDetail(preview.payload)}
        />
      ) : null}
      <main id="main" data-zone="studio">
        <PageHeader index={s.index} eyebrow={s.eyebrow} title={s.title} lede={s.lede}>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <CommandButton command="get_cv" />
          </div>
        </PageHeader>

        <Section label={asText(s.portfolioLabel)}>
          <div className="studio-split">
            <div>
              <div className="measure">
                <p>{renderHtml(s.portfolioHtml)}</p>
              </div>
              <div className="mt-6">
                <a
                  href={blendkit}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h4"
                >
                  <span className="p">&gt;</span>
                  {asText(s.blendkitLabel)}
                </a>
              </div>
            </div>
            <DirRow
              kind="dir"
              n={asText(s.portfolioCard.n)}
              name={asText(s.portfolioCard.title)}
              size={asText(s.portfolioCard.meta)}
              blurb={asText(s.portfolioCard.body)}
              href={blendkit}
            />
          </div>
        </Section>

        <Section label={asText(s.practiceLabel)} narrow>
          <SpecList items={asSpecList(s.practice)} />
        </Section>

        <Section label={asText(s.selectedLabel)} narrow>
          <div className="ledger">
            {(s.selected || []).map((item) => (
              <DirRow
                key={asText(item.n)}
                kind="dir"
                n={asText(item.n)}
                name={asText(item.title)}
                size={asText(item.meta)}
                blurb={asText(item.body)}
                href={item.href ? asText(item.href) : undefined}
              />
            ))}
          </div>
        </Section>

        <Section label={asText(s.relatedLabel)} narrow>
          <div className="measure">
            <p>{renderHtml(s.relatedHtml)}</p>
          </div>
        </Section>
      </main>
    </>
  );
}
