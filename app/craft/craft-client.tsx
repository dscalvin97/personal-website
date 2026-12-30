"use client";

import {
  PreviewBanner,
  applyPreviewPage,
  draftDetail,
  draftLabel,
  useCmsPreview,
} from "@/components/cms-preview";
import { PageHeader, Section, SpecList } from "@/components/page-parts";
import { craft as baseCraft } from "@/lib/content";

function asText(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    const o = value as { item?: unknown; text?: unknown };
    return String(o.item ?? o.text ?? "");
  }
  return String(value);
}

function asTextList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(asText).filter(Boolean);
}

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

/** /craft — same ledger shell: what I make, how patterns are written, contact. */
export function CraftPageClient() {
  const preview = useCmsPreview();
  const c = preview.payload?.collection;
  const cr = applyPreviewPage(baseCraft, preview.payload, "craft", preview.nonce);

  return (
    <>
      {preview.mode && c === "craft" ? (
        <PreviewBanner
          label={draftLabel(preview.payload)}
          detail={draftDetail(preview.payload)}
        />
      ) : null}
      <main id="main" data-zone="craft">
        <div className="page">
          <PageHeader index={cr.index} eyebrow={cr.eyebrow} title={cr.title} lede={cr.lede} />

          <Section id="make" label={cr.makeLabel}>
            <div className="prose">
              {asTextList(cr.make).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Section>

          <Section id="patterns" label={cr.patternsLabel}>
            <SpecList items={asSpecList(cr.patterns)} />
          </Section>

          <Section id="contact" label={cr.contactLabel}>
            <div className="prose">
              <p>{renderHtml(cr.contactHtml)}</p>
            </div>
          </Section>
        </div>
      </main>
    </>
  );
}
