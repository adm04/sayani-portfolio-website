"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

// Lenis gives the bergberg-style eased wheel scroll (eases over ~40 frames, 1.2x distance).
// autoToggle pauses it while the menu or lightbox sets overflow:hidden on <html>.
export function SmoothScroll() {
  const pathname = usePathname();
  // Lenis runs its own frame loop; ScrollTrigger just follows its scroll position.
  useLenis(() => ScrollTrigger.update());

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
    <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1.2, autoToggle: true, anchors: true }} />
  );
}
