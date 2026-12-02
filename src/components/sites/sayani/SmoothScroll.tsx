"use client";

import { ReactLenis } from "lenis/react";

// Matches bergberg's Framer smooth scroll: wheel eases over ~40 frames, 1.2x distance.
// autoToggle pauses it while the menu or lightbox sets overflow:hidden on <html>.
export function SmoothScroll() {
  return <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1.2, autoToggle: true, anchors: true }} />;
}
