"use client";

import { ReactLenis } from "lenis/react";
import type { LenisOptions } from "lenis";
import type { ReactNode } from "react";

const lenisOptions: LenisOptions = {
  lerp: 0.09,
  duration: 1.1,
  smoothWheel: true,
  syncTouch: false,
  wheelMultiplier: 1,
  autoRaf: true,
  anchors: { offset: 0 },
  respectReducedMotion: true,
};

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
}
