"use client";

import { useEffect, useState } from "react";

/**
 * Light theme toggle. The pre-paint script in app/layout.tsx applies the
 * saved choice before first paint; this keeps the checkbox in sync and
 * writes the preference back.
 */
export function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
  }, []);

  return (
    <label className="x1">
      <input
        type="checkbox"
        checked={light}
        onChange={(e) => {
          const next = e.target.checked;
          setLight(next);
          if (next) document.documentElement.dataset.theme = "light";
          else delete document.documentElement.dataset.theme;
          document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute("content", next ? "#f4f0e6" : "#0c110e");
          try {
            localStorage.setItem("cf-theme", next ? "light" : "dark");
          } catch {
            /* storage unavailable — applies for this session only */
          }
        }}
      />
      <span className="lb">light</span>
    </label>
  );
}
