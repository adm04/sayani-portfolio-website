"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, type LenisRef } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

// Lenis gives the bergberg-style eased wheel scroll (eases over ~40 frames, 1.2x distance).
// GSAP's ticker drives it so scrolling and every GSAP animation share one frame loop.
// autoToggle pauses it while the menu or lightbox sets overflow:hidden on <html>.
export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
    };
  }, []);

  // Fade-up for anything marked data-fade, re-run on every page.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.set("[data-fade]", { autoAlpha: 0, y: 40 });
      ScrollTrigger.batch("[data-fade]", {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, clearProps: "transform" }),
      });
    });
    return () => ctx.revert();
  }, [pathname]);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ lerp: 0.1, wheelMultiplier: 1.2, autoToggle: true, anchors: true, autoRaf: false }}
    />
  );
}
