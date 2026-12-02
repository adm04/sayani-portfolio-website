"use client";

import { useEffect, useState } from "react";
import { CITY, heroSlides, NAME, ROLE } from "./data";
import s from "./site.module.css";

const HOLD_MS = 3500;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(-1);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setPrev(index);
      setIndex((index + 1) % heroSlides.length);
    }, HOLD_MS);
    return () => window.clearTimeout(id);
  }, [index]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className={s.hero} aria-label="Selected work" data-ripple>
      {heroSlides.map(({ shot, label }, i) => (
        <div key={shot.src} className={s.slide} data-intro-media data-active={i === index} data-prev={i === prev}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.slideBackdrop} src={shot.thumb} alt="" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={s.slideArt}
            data-ripple-target
            src={shot.src}
            alt={`${label}, design by ${NAME}`}
            style={{ "--r": shot.w / shot.h } as React.CSSProperties}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        </div>
      ))}
      <div className={s.heroShade} />
      <div className={s.heroContent}>
        <div className={`${s.heroMeta} ${s.label}`}>
          <span>{ROLE}</span>
          <span>Based in {CITY}</span>
          <span>Portfolio 2026</span>
          <span>Scroll ↓</span>
        </div>
        <h1 className={s.heroTitle} data-intro-title>{NAME.toUpperCase()}</h1>
        <div className={`${s.heroCounter} ${s.label}`}>
          <span style={{ fontVariantNumeric: "tabular-nums" }}>
            {pad(index + 1)} / {pad(heroSlides.length)}
          </span>
          <span className={s.track}>
            <span
              key={index}
              className={`${s.fill} ${s.fillRun}`}
              style={{ animationDuration: `${HOLD_MS}ms` }}
            />
          </span>
          <span className={s.heroCaption}>{heroSlides[index].label}</span>
        </div>
      </div>
    </section>
  );
}
