"use client";

import { useRef, useState } from "react";
import { services } from "./data";
import s from "./site.module.css";

export function Services() {
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = previewRef.current;
    if (!el) return;
    el.style.left = `${e.clientX + 24}px`;
    el.style.top = `${e.clientY - 150}px`;
  };

  return (
    <section className={s.services} data-fade>
      <div className={s.label}>(Services)</div>
      <div className={s.serviceList} onPointerMove={move} onPointerLeave={() => setHover(null)}>
        {services.map((sv, i) => {
          const isOpen = open === i;
          return (
            <div
              key={sv.n}
              className={`${s.service} ${isOpen ? s.serviceOpen : ""}`}
              onPointerEnter={() => setHover(i)}
            >
              <button
                type="button"
                className={s.serviceHead}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className={s.number}>({sv.n})</span>
                <span className={s.title}>{sv.title}</span>
                <span className={s.serviceIcon} aria-hidden="true" />
              </button>
              <div className={s.serviceBody}>
                <div className={s.serviceBodyInner}>
                  <div className={s.serviceCols}>
                    <p className={s.serviceText}>{sv.text}</p>
                    <span className={s.label}>{sv.tags}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div ref={previewRef} className={s.preview} data-visible={hover !== null} aria-hidden="true">
        {services.map((sv, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={sv.n} src={sv.image} alt="" data-active={hover === i} />
        ))}
      </div>
    </section>
  );
}
