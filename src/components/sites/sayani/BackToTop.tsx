"use client";

import s from "./site.module.css";

export function BackToTop() {
  return (
    <button
      type="button"
      className={`${s.backTop} ${s.label}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      Back to top ↑
    </button>
  );
}
