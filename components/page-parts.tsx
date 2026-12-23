import type { ReactNode } from "react";
import Link from "next/link";

export function PageHeader({
  index,
  eyebrow,
  title,
  lede,
  children,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-head">
      <div className="shell enter">
        <p className="eyebrow">
          {index} / {eyebrow}
        </p>
        <h1 className="page-title">{title}</h1>
        <p className="page-lede">{lede}</p>
        {children}
      </div>
    </header>
  );
}

export function Section({
  id,
  label,
  narrow,
  children,
}: {
  /** Anchor target for in-page navigation. */
  id?: string;
  label: string;
  /** Reading-column rhythm for prose sections. */
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section">
      <div className="shell">
        <div className="section-head">
          <h2 className="section-label">{label}</h2>
          <div className="tick-rule" aria-hidden="true" />
        </div>
        <div className={narrow ? "max-w-2xl" : undefined}>{children}</div>
      </div>
    </section>
  );
}

export function SpecList({
  items,
}: {
  items: { k: string; v: string }[];
}) {
  return (
    <dl className="spec">
      {items.map((item) => (
        <div key={item.k} className="spec-row">
          <dt>{item.k}</dt>
          <dd>{item.v}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Ledger row: number, name, meta, optional blurb, trailing arrow.
 * The old `drwxr-xr-x` costume is gone; the structure is still a
 * directory listing, just quiet.
 */
export function DirRow({
  kind = "file",
  n,
  name,
  size,
  blurb,
  href,
  tone,
}: {
  kind?: "dir" | "file";
  n?: string;
  name: string;
  size?: string;
  blurb?: string;
  href?: string;
  /** Optional zone tint for index rows that preview a route's accent. */
  tone?: string;
}) {
  const cls = `dirrow ${kind === "file" ? "file" : ""} reveal`;
  const external = !!href && /^https?:\/\//.test(href);
  // The row draws its own arrow; strip one the content already appended.
  const cleanSize = size?.replace(/\s*↗\s*$/, "");
  const body = (
    <>
      {n ? <span className="n">{n}</span> : <span className="n" />}
      <span className="nm">{name}</span>
      {cleanSize ? <span className="sz">{cleanSize}</span> : <span className="sz" />}
      <span className="ar" aria-hidden="true">
        {external ? "↗" : "→"}
      </span>
      {blurb ? <span className="bl">{blurb}</span> : null}
    </>
  );

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        data-tone={tone}
      >
        {body}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={cls} data-tone={tone}>
        {body}
      </Link>
    );
  }
  return (
    <div className={cls} data-tone={tone}>
      {body}
    </div>
  );
}

export function LinkLine({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const cls =
    "text-brass underline decoration-copper/50 underline-offset-4 transition-colors hover:text-copper";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}
