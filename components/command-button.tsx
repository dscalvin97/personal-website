"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/content";

/** Command set. Shop commands return only when there is a real product. */
export type Command = "get_cv" | "mail_calvin" | "copy_email";

/**
 * Action buttons: one primary (the CV), quiet outlined for the rest.
 * copy_email confirms by swapping its own label to "copied" (and a
 * visually hidden status), so it still works with motion off.
 */
export function CommandButton({ command }: { command: Command }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    []
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      return; // clipboard unavailable — no stamp, no lie
    }
    setCopied(true);
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  const variant = command === "get_cv" ? " btn-primary" : " btn-quiet";

  if (command === "copy_email") {
    return (
      <>
        <button type="button" onClick={copyEmail} className={`btn${variant}`}>
          {copied ? "copied" : "Copy email"}
        </button>
        {/* 4.1.3 status message: the label swap alone is visual-only feedback */}
        <span role="status" className="sr-only">
          {copied ? "Email copied to clipboard" : ""}
        </span>
      </>
    );
  }

  if (command === "get_cv") {
    return (
      <a
        className={`btn${variant}`}
        href={profile.resumePdf}
        download="Calvin-Dsouza-Resume.pdf"
      >
        Download the CV
      </a>
    );
  }

  return (
    <a className={`btn${variant}`} href={`mailto:${profile.email}`}>
      Email Calvin
    </a>
  );
}
