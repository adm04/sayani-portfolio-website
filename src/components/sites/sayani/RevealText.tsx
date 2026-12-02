"use client";

import { useEffect, useRef, useState } from "react";
import s from "./site.module.css";

export type Segment = { text: string; dim?: boolean };

export function RevealText({
  segments,
  className,
  as: Tag = "p",
}: {
  segments: Segment[];
  className?: string;
  as?: "p" | "div";
}) {
  const ref = useRef<HTMLParagraphElement & HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let wordIndex = 0;
  return (
    <Tag ref={ref} className={`${className ?? ""} ${shown ? s.revealed : ""}`}>
      {segments.map((seg, si) => (
        <span key={si} className={seg.dim ? s.dim : undefined}>
          {seg.text
            .split(/(?<=\s)/)
            .filter(Boolean)
            .map((w, wi) => {
              const delay = wordIndex++ * 35;
              return (
                <span key={wi} className={s.word} style={{ transitionDelay: `${delay}ms` }}>
                  {w}
                </span>
              );
            })}
        </span>
      ))}
    </Tag>
  );
}
