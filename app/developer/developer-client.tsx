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
import { IndexRow, PageHeader, Section, SpecList } from "@/components/page-parts";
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

function plainList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((raw) =>
      typeof raw === "string"
        ? raw
        : String(
            (raw as { item?: unknown; text?: unknown }).item ??
              (raw as { text?: unknown }).text ??
              ""
          )
    )
    .filter(Boolean);
}

/**
 * /developer — the resume as a ledger: section index, selected work as
 * index rows, employment as hairline role rows, education and stack as
 * tables. The old /work content (experience, highlights, education,
 * tools, contact) is folded in here.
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
        <div className="page">
          <PageHeader
            index={d.index}
            eyebrow={d.eyebrow}
            title={d.title}
            lede={d.lede}
          >
            <div className="page-actions">
              <CommandButton command="get_cv" />
              <span className="section-note">Updated {siteMeta.updatedAt}</span>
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
            <div className="prose">
              {asTextList(d.how).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Section>

          <Section
            id="case-files"
            label={d.casesLabel}
            note={`${String((d.cases || []).length).padStart(2, "0")} entries`}
          >
            <div className="index">
              {(d.cases || []).map((cse) => (
                <IndexRow
                  key={asText(cse.n)}
                  n={asText(cse.n)}
                  title={asText(cse.title)}
                  tag={asText(cse.meta)}
                  blurb={asText(cse.body)}
                />
              ))}
            </div>
          </Section>

          <Section
            id="experience"
            label={workPage.sections.experience}
            note={`${String(roles.length).padStart(2, "0")} roles`}
          >
            {preview.mode && c === "roles" ? (
              <div className="mb-8 border border-hairline bg-row p-6">
                <p className="section-note">draft role · live preview</p>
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
                      <h3 className="mt-3 text-xl font-semibold">
                        {draft.company || (
                          <span className="text-muted">
                            (no company — keys:{" "}
                            {Object.keys(preview.payload!.entry || {}).join(", ") ||
                              "none"}
                            )
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-muted">{draft.title}</p>
                      <p className="section-note mt-1">
                        {[draft.period, draft.location].filter(Boolean).join(" · ")}
                      </p>
                      <p className="mt-3 text-sm">{draft.summary}</p>
                      <ul className="bullets mt-3">
                        {draft.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </>
                  );
                })()}
              </div>
            ) : null}

            <div className="roles">
              {roles.map((role, i) => (
                <article
                  key={String(role.slug ?? role.id ?? role.company ?? i)}
                  className="role"
                >
                  <div className="role-head">
                    <p className="role-period">
                      {String(i + 1).padStart(2, "0")} · {role.period}
                    </p>
                    <div>
                      <h3 className="role-company">
                        {role.href ? (
                          <a
                            href={role.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {role.company}
                          </a>
                        ) : (
                          role.company
                        )}
                        {role.__draft ? (
                          <span className="draft-flag">draft</span>
                        ) : null}
                      </h3>
                      <p className="role-title">{role.title}</p>
                    </div>
                    <p className="role-place">
                      {role.location}
                      {role.href ? (
                        <>
                          <br />
                          <a
                            href={role.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            company site ↗
                          </a>
                        </>
                      ) : null}
                    </p>
                  </div>

                  <p className="role-summary">{role.summary}</p>

                  <ul className="bullets mt-4">
                    {plainList(role.highlights).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  {plainList(role.tech).length ? (
                    <p className="role-tech">{plainList(role.tech).join("  ·  ")}</p>
                  ) : null}
                </article>
              ))}
            </div>
          </Section>

          <Section
            id="highlights"
            label={workPage.sections.highlights}
            note={`${String(achievements.length).padStart(2, "0")} entries`}
          >
            <ul className="bullets">
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section
            id="education"
            label={workPage.sections.education}
            note={`${String(education.length).padStart(2, "0")} entries`}
          >
            <table className="ledger">
              <thead>
                <tr>
                  <th scope="col">Credential</th>
                  <th scope="col">School</th>
                  <th scope="col">Year</th>
                </tr>
              </thead>
              <tbody>
                {education.map((item) => (
                  <tr key={String(item.slug ?? item.credential)}>
                    <td>{item.credential}</td>
                    <td className="muted">{item.school}</td>
                    <td className="num">{item.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>

          <Section id="stack" label={d.stackLabel}>
            <SpecList items={asSpecList(d.stack)} />
          </Section>

          <Section id="tools" label={workPage.sections.tools}>
            <div className="prose">
              <p>
                {skills.languages}. {skills.web}. {skills.data}. {skills.cloud}.{" "}
                {skills.creative}. {skills.also}.
              </p>
            </div>
            <p className="note">{workPage.toolsNote}</p>
            <div className="mt-6">
              <CommandButton command="get_cv" />
            </div>
          </Section>

          <Section id="contact" label={workPage.sections.contact}>
            <div className="prose">
              <p>
                {profile.name} · {profile.location} ·{" "}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
            </div>
            <div className="page-actions">
              <CommandButton command="mail_calvin" />
              <CommandButton command="copy_email" />
            </div>
          </Section>

          <Section label={d.furtherLabel}>
            <div className="prose">
              <p>{renderHtml(d.furtherHtml)}</p>
            </div>
          </Section>
        </div>
      </main>
    </>
  );
}
