"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

// bergberg's cursor: an 8px inverting dot that swaps for a "View" label over [data-cursor] elements.
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    let mode = "";

    const onMove = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      el.style.opacity = "1";
      const text = (e.target as Element).closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      if (text === mode) return;
      mode = text;
      if (text && label.current) label.current.textContent = text;
      gsap.to(dot.current, { scale: text ? 0 : 1, duration: 0.32, ease: "power3.out" });
      gsap.to(label.current, { scale: text ? 1 : 0, autoAlpha: text ? 1 : 0, duration: 0.32, ease: "power3.out" });
    };
    const onLeave = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" style={{ position: "fixed", left: 0, top: 0, zIndex: 9999, pointerEvents: "none", opacity: 0, transition: "opacity 160ms linear" }}>
      <div
        ref={dot}
        style={{ position: "absolute", width: 8, height: 8, borderRadius: "50%", background: "#cbcac9", mixBlendMode: "difference", translate: "-50% -50%" }}
      />
      <div
        ref={label}
        style={{
          position: "absolute",
          translate: "-50% -50%",
          padding: "6px 10px",
          background: "#1c1b19",
          color: "#f5f3ef",
          font: "500 11px/1.3 var(--font-switzer), Switzer, Arial, sans-serif",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          transform: "scale(0)",
          opacity: 0,
        }}
      >
        View
      </div>
    </div>
  );
}
