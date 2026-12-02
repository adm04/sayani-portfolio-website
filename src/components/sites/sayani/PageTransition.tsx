"use client";

import gsap from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// bergberg's project transition: the clicked image grows to fill a dark screen, then the page fades in under it.
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[data-transition]");
      const img = link?.querySelector<HTMLImageElement>("[data-ripple-target]") ?? link?.querySelector("img");
      if (!link || !img || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();

      const r = img.getBoundingClientRect();
      const el = document.createElement("div");
      el.setAttribute("aria-hidden", "true");
      el.style.cssText = "position:fixed;inset:0;z-index:9000;pointer-events:none;overflow:hidden";
      const bg = document.createElement("div");
      bg.style.cssText = "position:absolute;inset:0;background:#1c1b19;opacity:0";
      const clone = img.cloneNode() as HTMLImageElement;
      clone.removeAttribute("data-ripple-target");
      clone.style.cssText = `position:absolute;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;object-fit:cover;object-position:${getComputedStyle(img).objectPosition};max-width:none`;
      el.append(bg, clone);
      document.body.append(el);
      overlay.current = el;

      const path = link.pathname.startsWith(BASE) ? link.pathname.slice(BASE.length) || "/" : link.pathname;
      gsap
        .timeline({ onComplete: () => router.push(path) })
        .to(bg, { opacity: 1, duration: 0.45, ease: "power2.out" }, 0)
        .to(clone, { left: 0, top: 0, width: innerWidth, height: innerHeight, duration: 0.8, ease: "power3.inOut" }, 0);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // New page is in: lift the overlay away.
  useEffect(() => {
    const el = overlay.current;
    if (!el) return;
    overlay.current = null;
    window.scrollTo(0, 0);
    gsap.to(el, { autoAlpha: 0, duration: 0.6, ease: "power2.out", delay: 0.1, onComplete: () => el.remove() });
  }, [pathname]);

  return null;
}
