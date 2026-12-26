"use client";

import { useEffect, useRef, type ElementType } from "react";

type DecodeTag =
  | "span"
  | "div"
  | "p"
  | "h2"
  | "h3"
  | "dt"
  | "dd"
  | "strong"
  | "code";

type DecodeTextProps = {
  text: string;
  as?: DecodeTag;
  className?: string;
  /** Milliseconds to wait after entering the viewport. */
  delay?: number;
  duration?: number;
  seed?: number;
  /** Show a blinking crimson block while characters resolve. */
  caret?: boolean;
};

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789#%&@$?/<>";

function hash(seed: number, index: number) {
  let value = (seed * 374761393 + index * 668265263 + 0x9e3779b9) >>> 0;
  value = Math.imul(value ^ (value >>> 13), 1274126177) >>> 0;
  return (value ^ (value >>> 16)) >>> 0;
}

function isScrambleable(char: string) {
  return /[A-Za-z0-9]/.test(char);
}

/**
 * Terminal-style text decode. The server renders the final copy, so the text
 * is there without JS or before scroll. When the element enters the viewport
 * (once), its characters scramble and snap back left to right. The text node
 * itself is updated in place, so accessible names never duplicate.
 */
export function DecodeText({
  text,
  as = "span",
  className,
  delay = 0,
  duration,
  seed = 1,
  caret = true,
}: DecodeTextProps) {
  const tagRef = useRef<HTMLElement | null>(null);
  const outputRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const tag = tagRef.current;
    const output = outputRef.current;
    if (!tag || !output) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      output.textContent = text;
      tag.dataset.decodeState = "done";
      return;
    }

    const chars = Array.from(text);
    const total = duration ?? Math.min(1200, 520 + chars.length * 26);
    // Mostly left-to-right, with a little jitter so words resolve unevenly.
    const thresholds = chars.map((_, index) => {
      const order = chars.length <= 1 ? 0 : index / (chars.length - 1);
      return order * 0.68 + (hash(seed, index) % 1000) / 1000 * 0.32;
    });

    let raf = 0;
    let timer = 0;
    let started = false;

    const render = (elapsed: number) => {
      const progress = Math.min(1, elapsed / total);
      const glyphTick = Math.floor(elapsed / 48);
      let result = "";
      let done = true;

      for (let index = 0; index < chars.length; index += 1) {
        const char = chars[index];
        if (!isScrambleable(char) || progress >= thresholds[index]) {
          result += char;
        } else {
          done = false;
          result +=
            GLYPHS[(hash(seed + 17, index) + glyphTick * 7) % GLYPHS.length];
        }
      }

      output.textContent = result;
      return done;
    };

    const tick = (now: number) => {
      const done = render(now - startTime);
      if (done) {
        output.textContent = text;
        tag.dataset.decodeState = "done";
        raf = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    let startTime = 0;

    const begin = () => {
      if (started) return;
      started = true;
      tag.dataset.decodeState = "decoding";
      startTime = performance.now();
      // First frame immediately so the scramble is visible right on entry.
      const done = render(0);
      if (done) {
        output.textContent = text;
        tag.dataset.decodeState = "done";
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(begin, delay);
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.3 },
    );
    observer.observe(tag);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [text, delay, duration, seed]);

  const Tag = as as ElementType;

  return (
    <Tag
      ref={tagRef as never}
      className={className}
      data-decode-text=""
      data-decode-state="pending"
      data-decode-caret={caret ? "" : undefined}
    >
      <span ref={outputRef} className="decode-output">
        {text}
      </span>
    </Tag>
  );
}
