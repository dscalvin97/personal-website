"use client";

import {
  PreviewBanner,
  applyPreviewEducation,
  applyPreviewPage,
  applyPreviewRoles,
  draftDetail,
  draftLabel,
  useCmsPreview,
} from "@/components/cms-preview";
import { CommandButton } from "@/components/command-button";
import {
  DirRow,
  PageHeader,
  Section,
  SpecList,
} from "@/components/page-parts";
import { normalizeRoleEntry } from "@/lib/preview";
import {
  achievements as baseAchievements,
  developer as baseDeveloper,
  education as baseEducation,
  profile as baseProfile,
  roles as baseRoles,
  skills as baseSkills,
  siteMeta as baseSiteMeta,
  workPage as baseWorkPage,
} from "@/lib/content";

function asText(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    const o = value as { item?: unknown; text?: unknown; k?: unknown; v?: unknown };
    return String(o.item ?? o.text ?? o.k ?? "");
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
 * /developer is the whole software story: the old /work content
 * (experience, highlights, education, tools, contact) is folded in
 * here.
 */
export function DeveloperPageClient() {
  const preview = useCmsPreview();
  const c = preview.payload?.collection;

  const d = applyPreviewPage(baseDeveloper, preview.payload, "developer", preview.nonce);
  const workPage = applyPreviewPage(baseWorkPage, preview.payload, "work-page", preview.nonce);
  const profile = applyPreviewPage(baseProfile, preview.payload, "profile", preview.nonce);
  const skills = applyPreviewPage(baseSkills, preview.payload, "skills", preview.nonce);
  const siteMeta = applyPreviewPage(baseSiteMeta, preview.payload, "site-meta", preview.nonce);
  const achBase = { items: baseAchievements.map((text) => ({ text })) };
  const achMerged = applyPreviewPage(achBase, preview.payload, "achievements", preview.nonce);
  const achievements = (achMerged.items ?? []).map((i) => i.text);

  const roles = applyPreviewRoles(
    baseRoles as unknown as Array<Record<string, unknown>>,
    preview.payload,
    preview.nonce
  ) as typeof baseRoles;

  const education = applyPreviewEducation(
    baseEducation as unknown as Array<Record<string, unknown>>,
    preview.payload,
    preview.nonce
  ) as typeof baseEducation;

  const showBanner =
    preview.mode &&
    [
      "developer",
      "work-page",
      "profile",
      "skills",
      "achievements",
      "site-meta",
      "roles",
      "education",
    ].includes(String(c));

  const toc: [string, string][] = [
    ["how-i-work", d.howLabel],
    ["case-files", d.casesLabel],
    ["experience", workPage.sections.experience],
    ["highlights", workPage.sections.highlights],
    ["education", workPage.sections.education],
    ["stack", d.stackLabel],
    ["tools", workPage.sections.tools],
    ["contact", workPage.sections.contact],
  ];

  return (
    <>
      {showBanner ? (
        <PreviewBanner
          label={draftLabel(preview.payload)}
          detail={draftDetail(preview.payload)}
        />
      ) : null}
      <main id="main" data-zone="developer">
        <PageHeader index={d.index} eyebrow={d.eyebrow} title={d.title} lede={d.lede}>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <CommandButton command="get_cv" />
            <p className="meta">Updated {siteMeta.updatedAt}</p>
          </div>
          <nav className="page-toc" aria-label="On this page">
            {toc.map(([id, label], i) => (
              <a key={id} href={`#${id}`}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                {label}
              </a>
            ))}
          </nav>
        </PageHeader>

        <Section id="how-i-work" label={d.howLabel}>
          <div className="measure">
            {asTextList(d.how).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="case-files" label={d.casesLabel}>
          <div className="ledger">
            {(d.cases || []).map((cse) => (
              <DirRow
                key={asText(cse.n)}
                kind="file"
                n={asText(cse.n)}
                name={asText(cse.title)}
                size={asText(cse.meta)}
                blurb={asText(cse.body)}
              />
            ))}
          </div>
        </Section>

        <Section id="experience" label={workPage.sections.experience}>
          <div>
            {preview.mode && c === "roles" ? (
              <div className="mb-8 border border-hairline bg-raised p-6">
                <p className="meta text-accent">draft role · live preview</p>
                {(() => {
                  const draft = normalizeRoleEntry(preview.payload!.entry) as {
                    company: string;
                    title: string;
                    period: string;
                    location: string;
                    summary: string;
                    highlights: string[];
                  };
                  return (
                    <>
                      <h3 className="mt-3 text-xl font-semibold text-fg">
                        {draft.company || (
                          <span className="text-fg-3">
                            (no company — keys:{" "}
                            {Object.keys(preview.payload!.entry || {}).join(", ") || "none"})
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-fg-2">{draft.title}</p>
                      <p className="meta mt-1">
                        {[draft.period, draft.location].filter(Boolean).join(" · ")}
                      </p>
                      <p className="measure mt-3 text-sm">{draft.summary}</p>
                      <ul className="bullets">
                        {draft.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </>
                  );
                })()}
              </div>
            ) : null}

            {roles.map((role, i) => (
              <article
                key={String(role.slug ?? role.id ?? role.company ?? i)}
                className="role reveal"
              >
                <div className="role-top">
                  <div>
                    <p className="role-period">
                      {String(i + 1).padStart(2, "0")} · {role.period}
                    </p>
                    <h3 className="role-company">
                      {role.company}
                      {role.__draft ? (
                        <span className="ml-2 align-middle font-mono text-[0.6rem] text-accent">
                          draft
                        </span>
                      ) : null}
                    </h3>
                    <p className="role-title">{role.title}</p>
                  </div>
                  <p className="role-place">
                    {role.location}
                    {role.href ? (
                      <>
                        <br />
                        <a href={role.href} target="_blank" rel="noopener noreferrer">
                          site ↗
                        </a>
                      </>
                    ) : null}
                  </p>
                </div>

                <p className="role-summary">{role.summary}</p>

                <ul className="bullets">
                  {(Array.isArray(role.highlights) ? role.highlights : []).map((raw) => {
                    const item =
                      typeof raw === "string"
                        ? raw
                        : String(
                            (raw as { item?: unknown; text?: unknown }).item ??
                              (raw as { text?: unknown }).text ??
                              ""
                          );
                    if (!item) return null;
                    return <li key={item}>{item}</li>;
                  })}
                </ul>

                {(() => {
                  const tech = Array.isArray(role.tech)
                    ? role.tech
                        .map((raw) =>
                          typeof raw === "string"
                            ? raw
                            : String(
                                (raw as { item?: unknown; text?: unknown }).item ??
                                  (raw as { text?: unknown }).text ??
                                  ""
                              )
                        )
                        .filter(Boolean)
                    : [];
                  return tech.length ? (
                    <p className="tagline">{tech.join("  ·  ")}</p>
                  ) : null;
                })()}
              </article>
            ))}
          </div>
        </Section>

        <Section id="highlights" label={workPage.sections.highlights}>
          <ul className="bullets max-w-none">
            {achievements.map((item) => (
              <li key={item} className="reveal">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="education" label={workPage.sections.education}>
          <div className="border-t border-hairline">
            {education.map((item) => (
              <div
                key={String(item.slug ?? item.credential)}
                className="edu-row"
              >
                <div>
                  <p className="edu-credential">{item.credential}</p>
                  <p className="edu-school">{item.school}</p>
                </div>
                <span className="meta">{item.year}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="stack" label={d.stackLabel}>
          <SpecList items={asSpecList(d.stack)} />
        </Section>

        <Section id="tools" label={workPage.sections.tools}>
          <div className="measure">
            <p>
              {skills.languages}. {skills.web}. {skills.data}. {skills.cloud}.{" "}
              {skills.creative}.
            </p>
            <p className="meta mt-4">{workPage.toolsNote}</p>
            <div className="mt-6">
              <CommandButton command="get_cv" />
            </div>
          </div>
        </Section>

        <Section id="contact" label={workPage.sections.contact}>
          <div className="measure">
            <p>
              {profile.name} · {profile.location}
            </p>
            <p className="meta mt-2">{profile.email}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CommandButton command="mail_calvin" />
              <CommandButton command="copy_email" />
            </div>
          </div>
        </Section>

        <Section label={d.furtherLabel}>
          <div className="measure">
            <p>{renderHtml(d.furtherHtml)}</p>
          </div>
        </Section>
      </main>
    </>
  );
}
