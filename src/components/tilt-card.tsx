"use client";

import { useEffect, useRef, type ReactNode } from "react";

const MAX_TILT_X = 4.2;
const MAX_TILT_Y = 5.4;
const HOVER_LIFT = -4;

/**
 * Pointer-driven 3D tilt for dossier cards. Only active for fine pointers
 * without reduced-motion, and all motion is smoothed on a single rAF loop.
 * The inline transform is released once a card settles back to rest.
 */
export function TiltCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let active = false;
    let spotX = 50;
    let spotY = 50;
    const target = { rx: 0, ry: 0, lift: 0 };
    const current = { rx: 0, ry: 0, lift: 0 };

    const writeTransform = () => {
      node.style.transform = `perspective(1100px) rotateX(${current.rx.toFixed(
        3,
      )}deg) rotateY(${current.ry.toFixed(3)}deg) translate3d(0, ${current.lift.toFixed(
        2,
      )}px, 0)`;
    };

    const tick = () => {
      raf = 0;
      const ease = 0.16;
      current.rx += (target.rx - current.rx) * ease;
      current.ry += (target.ry - current.ry) * ease;
      current.lift += (target.lift - current.lift) * ease;

      const settled =
        Math.abs(target.rx - current.rx) < 0.01 &&
        Math.abs(target.ry - current.ry) < 0.01 &&
        Math.abs(target.lift - current.lift) < 0.01;

      if (settled) {
        current.rx = target.rx;
        current.ry = target.ry;
        current.lift = target.lift;
      }

      writeTransform();

      if (!settled) {
        raf = requestAnimationFrame(tick);
      } else if (!active) {
        node.removeAttribute("data-tilting");
        node.style.removeProperty("transform");
        node.style.removeProperty("--spot-x");
        node.style.removeProperty("--spot-y");
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const release = () => {
      if (!active) return;
      active = false;
      target.rx = 0;
      target.ry = 0;
      target.lift = 0;
      schedule();
    };

    const onEnter = () => {
      if (!finePointer.matches || reduced.matches) return;
      active = true;
      target.lift = HOVER_LIFT;
      node.setAttribute("data-tilting", "true");
      schedule();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (!finePointer.matches || reduced.matches) {
        release();
        return;
      }

      const rect = node.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      target.ry = nx * 2 * MAX_TILT_Y;
      target.rx = -ny * 2 * MAX_TILT_X;
      target.lift = HOVER_LIFT;

      spotX = Math.min(100, Math.max(0, (nx + 0.5) * 100));
      spotY = Math.min(100, Math.max(0, (ny + 0.5) * 100));
      node.style.setProperty("--spot-x", `${spotX.toFixed(1)}%`);
      node.style.setProperty("--spot-y", `${spotY.toFixed(1)}%`);

      if (!active) {
        active = true;
        node.setAttribute("data-tilting", "true");
      }
      schedule();
    };

    const onPreferenceChange = () => {
      if (!finePointer.matches || reduced.matches) release();
    };

    node.addEventListener("pointerenter", onEnter);
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", release);
    node.addEventListener("pointercancel", release);
    finePointer.addEventListener("change", onPreferenceChange);
    reduced.addEventListener("change", onPreferenceChange);

    return () => {
      node.removeEventListener("pointerenter", onEnter);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", release);
      node.removeEventListener("pointercancel", release);
      finePointer.removeEventListener("change", onPreferenceChange);
      reduced.removeEventListener("change", onPreferenceChange);
      if (raf) cancelAnimationFrame(raf);
      node.removeAttribute("data-tilting");
      node.style.removeProperty("transform");
      node.style.removeProperty("--spot-x");
      node.style.removeProperty("--spot-y");
    };
  }, []);

  return (
    <div ref={ref} className={`tilt-card${className ? ` ${className}` : ""}`}>
      {children}
      <span aria-hidden="true" className="dossier-glare" />
    </div>
  );
}
