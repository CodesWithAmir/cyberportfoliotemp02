"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

/*
 * WebGL is client-only and non-critical: if it fails or JS is slow to load,
 * the page simply renders without it. The chunk is split out of the initial
 * bundle and never server-rendered.
 */
const NetworkScene = dynamic(
  () => import("@/components/network-scene").then((mod) => mod.NetworkScene),
  { ssr: false },
);

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

/**
 * Decorative 3D backdrop. Sits on its own fixed layer between the micro-grid
 * and the content, ignores all pointer input, and is hidden from assistive
 * tech. Scroll progress is captured by GSAP ScrollTrigger and passed to the
 * scene, which flies the camera through the lattice.
 */
export function NetworkBackground() {
  const progressRef = useRef(0);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const host = canvasHostRef.current;

    /*
     * Presence of the scene per scroll position:
     * - slightly quieter on compact screens, where copy spans the full width;
     * - dips through the capabilities list and project dossiers so the
     *   lattice never fights dense copy, then returns for contact and the
     *   terminal footer.
     */
    const applyPresence = (progress: number) => {
      if (!host) return;
      const compact = window.innerWidth < 768;
      const base = compact ? 0.76 : 1;
      const reading =
        smoothstep(0.24, 0.34, progress) *
        (1 - smoothstep(0.78, 0.88, progress));
      const quieting = compact ? 0.46 : 0.32;
      host.style.opacity = (base * (1 - reading * quieting)).toFixed(3);
    };

    progressRef.current = 0;

    if (reducedMotion) {
      applyPresence(0);
      return () => {
        host?.style.removeProperty("opacity");
      };
    }

    gsap.registerPlugin(ScrollTrigger);
    // Address-bar height changes on mobile shouldn't re-trigger the flight.
    ScrollTrigger.config({ ignoreMobileResize: true });

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        applyPresence(self.progress);
      },
      onRefresh: (self) => {
        progressRef.current = self.progress;
        applyPresence(self.progress);
      },
    });
    progressRef.current = trigger.progress;
    applyPresence(trigger.progress);

    // Lenis drives native scroll; nudge ScrollTrigger on every smoothed frame.
    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on("scroll", onLenisScroll);

    // Fonts and late layout can shift section heights: re-measure once ready.
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    if (document.fonts?.status === "loaded") {
      refresh();
    } else {
      document.fonts?.ready.then(refresh).catch(() => {});
    }
    window.addEventListener("load", refresh, { once: true });

    return () => {
      cancelled = true;
      lenis?.off("scroll", onLenisScroll);
      trigger.kill();
      host?.style.removeProperty("opacity");
    };
  }, [lenis, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      data-network-background=""
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
    >
      <div
        ref={canvasHostRef}
        data-network-canvas=""
        className="pointer-events-none absolute inset-0"
      >
        <NetworkScene progress={progressRef} reducedMotion={reducedMotion} />
      </div>
      <div className="scene-vignette pointer-events-none absolute inset-0" />
      <div className="scene-shade pointer-events-none absolute inset-0" />
    </div>
  );
}
