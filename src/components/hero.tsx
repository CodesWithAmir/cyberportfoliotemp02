import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { CSSProperties } from "react";
import { SignalPanel } from "@/components/signal-panel";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="relative mx-auto flex min-h-svh w-full max-w-[1280px] flex-col px-4 pt-28 sm:px-6 sm:pt-32 lg:px-10 lg:pt-36"
    >
      <div className="grid flex-1 items-center gap-14 pb-14 lg:grid-cols-12 lg:gap-8 lg:pb-16">
        <div className="lg:col-span-7">
          <p
            className="hero-rise flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-paper/60"
            style={{ "--delay": "40ms" } as CSSProperties}
          >
            <span aria-hidden="true" className="h-px w-6 bg-signal" />
            <span>{site.hero.eyebrow}</span>
            <span className="hidden sm:inline">
              / {site.hero.eyebrowDetail}
            </span>
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-heading text-5xl font-medium leading-[0.95] tracking-[-0.045em] text-paper sm:text-6xl md:text-7xl xl:text-8xl"
          >
            <span
              className="hero-line"
              style={{ "--delay": "100ms" } as CSSProperties}
            >
              {site.hero.titleLines[0]}
            </span>{" "}
            <span
              className="hero-line"
              style={{ "--delay": "180ms" } as CSSProperties}
            >
              {site.hero.titleLines[1]}
            </span>{" "}
            <span
              className="hero-line"
              style={{ "--delay": "260ms" } as CSSProperties}
            >
              {site.hero.titleLines[2]}
              <span className="text-signal">.</span>
            </span>
          </h1>

          <p
            className="hero-rise mt-6 max-w-[34rem] text-base leading-7 text-paper/65 sm:mt-7 sm:text-lg sm:leading-8"
            style={{ "--delay": "340ms" } as CSSProperties}
          >
            {site.hero.intro}
          </p>

          <div
            className="hero-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-10"
            style={{ "--delay": "420ms" } as CSSProperties}
          >
            <a
              href="#contact"
              className="btn-signal group inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-base font-medium tracking-[-0.01em] text-white focus-visible:outline-paper"
            >
              {site.hero.primaryCta}
              <ArrowUpRight
                size={16}
                weight="bold"
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-signal motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="#capabilities"
              className="group inline-flex h-12 items-center gap-2 rounded-lg px-1 text-sm font-medium text-paper/70 underline decoration-paper/25 underline-offset-[6px] transition-colors duration-200 ease-signal hover:text-paper hover:decoration-paper/60"
            >
              {site.hero.secondaryCta}
              <ArrowDown
                size={14}
                weight="bold"
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-signal motion-safe:group-hover:translate-y-0.5"
              />
            </a>
          </div>

          <ul
            aria-label="Core focus areas"
            className="hero-rise mt-10 flex flex-col items-start gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-paper/55 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2"
            style={{ "--delay": "500ms" } as CSSProperties}
          >
            {site.focus.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="hidden h-1 w-1 rounded-full bg-signal sm:block"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-px w-3 bg-signal sm:hidden"
                  />
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <SignalPanel />
        </div>
      </div>

      <div
        className="hero-rise flex items-center justify-between gap-4 border-t border-line py-5 font-mono text-xs uppercase tracking-[0.14em] text-paper/55 sm:py-6"
        style={{ "--delay": "580ms" } as CSSProperties}
      >
        <a
          href="#capabilities"
          className="inline-flex items-center gap-3 rounded-md text-paper/70 transition-colors duration-200 ease-signal hover:text-paper"
        >
          <span aria-hidden="true" className="h-3.5 w-px bg-signal" />
          Scroll to explore
        </a>
        <p className="hidden sm:block">
          Detection / Response / Resilience
        </p>
        <p className="sm:hidden">SOC / 01</p>
      </div>
    </section>
  );
}
