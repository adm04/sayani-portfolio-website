"use client";

import { useCallback, useEffect, useState } from "react";
import type { Shot } from "./data";
import s from "./site.module.css";

export function Gallery({ images, title, columns }: { images: Shot[]; title: string; columns: 1 | 2 | 3 }) {
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  const current = open === null ? null : images[open];

  return (
    <>
      <div className={s.gallery} data-cols={columns}>
        {images.map((img, i) => (
          <button key={img.src} type="button" className={s.galleryItem} data-fade data-cursor="Zoom" onClick={() => setOpen(i)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={columns === 1 ? img.src : img.thumb}
              alt={`${title}, ${i + 1} of ${images.length}`}
              width={img.w}
              height={img.h}
              loading={i < 2 ? "eager" : "lazy"}
            />
          </button>
        ))}
      </div>

      {current && open !== null && (
        <div className={s.lightbox} role="dialog" aria-modal="true" aria-label={`${title} image viewer`}>
          <button type="button" className={s.lightboxClose} onClick={() => setOpen(null)} aria-label="Close" />
          <div className={s.lightboxStage}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={`${title}, ${open + 1} of ${images.length}`}
              data-tall={current.h / current.w > 1.8}
            />
          </div>
          <div className={`${s.lightboxBar} ${s.label}`}>
            <button type="button" onClick={() => step(-1)}>
              ← Prev
            </button>
            <span>
              {String(open + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => step(1)}>
              Next →
            </button>
            <button type="button" onClick={() => setOpen(null)}>
              Close ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
