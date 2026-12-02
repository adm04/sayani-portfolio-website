"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import s from "./site.module.css";

const DURATION = 3200; // ms for the counter to reach 99 if the page has already loaded
const POOL = 16; // stickers on screen at once
const GAP = 30; // px the trail head travels before dropping the next sticker

function Digit({ value }: { value: number }) {
  return (
    <span className={s.loaderDigit}>
      <span style={{ transform: `translateY(${-value * 10}%)` }}>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i}>{i}</span>
        ))}
      </span>
    </span>
  );
}

// Intro screen: a sticker trail of her work follows the pointer (or wanders by itself) while a counter rolls to 99.
export function Loader({ stickers }: { stickers: string[] }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"loading" | "leaving" | "gone">("loading");
  const stage = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 600 : DURATION;
    const els = [...(stage.current?.children ?? [])] as HTMLElement[];

    let pointer: { x: number; y: number; t: number } | null = null;
    const onMove = (e: PointerEvent) => (pointer = { x: e.clientX, y: e.clientY, t: performance.now() });
    window.addEventListener("pointermove", onMove);

    const start = performance.now();
    let head = { x: innerWidth * 0.3, y: innerHeight * 0.45 };
    let last = { ...head };
    let next = 0;
    let raf = 0;
    let finished = false;

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      // Follow the pointer while it moves; otherwise wander on a Lissajous curve.
      const target =
        pointer && now - pointer.t < 700
          ? pointer
          : {
              x: innerWidth * (0.5 + 0.3 * Math.sin(t * 1.4)),
              y: innerHeight * (0.45 + 0.2 * Math.sin(t * 2.3 + 0.6)),
            };
      head = { x: head.x + (target.x - head.x) * 0.12, y: head.y + (target.y - head.y) * 0.12 };

      if (!reduced && els.length && Math.hypot(head.x - last.x, head.y - last.y) > GAP) {
        const el = els[next++ % els.length];
        const rot = Math.random() * 40 - 20;
        el.style.left = `${head.x}px`;
        el.style.top = `${head.y}px`;
        el.animate(
          [
            { transform: `translate(-50%,-50%) rotate(${rot}deg) scale(0)` },
            { transform: `translate(-50%,-50%) rotate(${rot}deg) scale(1.12)`, offset: 0.12 },
            { transform: `translate(-50%,-50%) rotate(${rot}deg) scale(1)`, offset: 0.2 },
            { transform: `translate(-50%,-50%) rotate(${rot}deg) scale(1)`, offset: 0.65 },
            { transform: `translate(-50%,-50%) rotate(${rot}deg) scale(0)` },
          ],
          { duration: 1800, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "forwards" },
        );
        last = { ...head };
      }

      // Time drives the count; it waits at 99 until the page (fonts, hero image) has loaded.
      const p = Math.min((now - start) / duration, 1);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const loaded = document.readyState === "complete";
      setCount(Math.min(Math.floor(eased * 99), loaded ? 99 : 90));
      if (p >= 1 && loaded && !finished) {
        finished = true;
        window.setTimeout(() => setPhase("leaving"), 250);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      html.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase !== "leaving" || !root.current) return;
    document.documentElement.style.overflow = "";
    const el = root.current;
    // Under a second end to end: stickers pop away, loader fades, page fades up with the hero settling in.
    const tl = gsap.timeline({ onComplete: () => setPhase("gone") });
    tl.to(el.querySelectorAll("img"), { scale: 0, duration: 0.35, ease: "power2.in", stagger: 0.015, overwrite: true })
      .to(el.lastElementChild, { yPercent: 100, duration: 0.45, ease: "power3.in" }, 0)
      .to(el, { autoAlpha: 0, duration: 0.6, ease: "power2.inOut" }, 0.2)
      .fromTo(["main", "[data-site-header]"], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: "power2.out", clearProps: "opacity,visibility" }, 0.3)
      .fromTo("[data-intro-media]", { scale: 1.08 }, { scale: 1, duration: 0.9, ease: "power3.out", clearProps: "transform" }, 0.3)
      .fromTo("[data-intro-title]", { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out", clearProps: "all" }, 0.4);
    return () => {
      tl.kill();
    };
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div ref={root} className={`${s.page} ${s.loader}`} aria-hidden="true">
      <div ref={stage}>
        {stickers.slice(0, POOL).map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt="" className={s.sticker} />
        ))}
      </div>
      <div className={`${s.loaderName} ${s.label}`}>Sayani Ghosh / Portfolio 2026</div>
      <div className={s.loaderCount}>
        <Digit value={Math.floor(count / 10)} />
        <Digit value={count % 10} />
      </div>
    </div>
  );
}
