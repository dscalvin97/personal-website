import type { ReactNode } from "react";
import Link from "next/link";

/** Page header: mono index line, display title, lede, optional actions/TOC. */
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
    <header>
      <p className="page-index">
        {index} <span aria-hidden="true">·</span> {eyebrow}
      </p>
      <h1 className="page-title">{title}</h1>
      <p className="page-lede">{lede}</p>
      {children}
    </header>
  );
}

/** Ledger section: hairline-headed label with optional mono note. */
export function Section({
  id,
  label,
  note,
  children,
}: {
  /** Anchor target for in-page navigation. */
  id?: string;
  label: string;
  /** Right-aligned mono note (count, stamp, source). */
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={id ? `${id}-label` : undefined}>
      <div className="section-head">
        <h2 className="section-label" id={id ? `${id}-label` : undefined}>
          {label}
        </h2>
        {note ? <span className="section-note">{note}</span> : null}
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

/** k/v ledger rows: label column in mono, value in reading size. */
export function SpecList({ items }: { items: { k: string; v: string }[] }) {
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
 * Index row: number, title, description, mono tag, trailing arrow.
 * Renders as a link row when href is given, a static row otherwise.
 */
export function IndexRow({
  n,
  title,
  tag,
  blurb,
  href,
}: {
  n?: string;
  title: string;
  tag?: string;
  blurb?: string;
  href?: string;
}) {
  const external = !!href && /^https?:\/\//.test(href);
  // The row draws its own arrow; strip one the content already appended.
  const cleanTag = tag?.replace(/\s*↗\s*$/, "");
  const body = (
    <>
      <span className="index-n">{n ?? ""}</span>
      <span className="index-title">{title}</span>
      <span className="index-desc">{blurb ?? ""}</span>
      <span className="index-tag">{cleanTag ?? ""}</span>
      {href ? (
        <span className="index-arrow" aria-hidden="true">
          {external ? "↗" : "→"}
        </span>
      ) : (
        <span aria-hidden="true" />
      )}
    </>
  );

  if (href && external) {
    return (
      <a
        className="index-row"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {body}
      </a>
    );
  }
  if (href) {
    return (
      <Link className="index-row" href={href}>
        {body}
      </Link>
    );
  }
  return <div className="index-row">{body}</div>;
}
