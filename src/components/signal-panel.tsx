const stages = ["Detect", "Correlate", "Contain"] as const;

export function SignalPanel() {
  return (
    <figure className="hero-visual mx-auto w-full max-w-[440px] lg:mr-0 lg:ml-auto xl:max-w-[460px]">
      <div className="relative mr-2.5 mb-2.5 sm:mr-3 sm:mb-3">
        {/* Offset frame: a quiet second layer of depth, no 3D. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border border-line/80 sm:translate-x-3 sm:translate-y-3"
        />

        <div className="relative rounded-2xl border border-line bg-surface p-2 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)]">
          <div className="overflow-hidden rounded-lg border border-line/80 bg-obsidian">
            <div className="flex h-12 items-center justify-between border-b border-line/80 px-4">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-signal ring-4 ring-signal/15"
                />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-paper/75">
                  Signal field
                </span>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-paper/50">
                Sec / 01
              </span>
            </div>

            <div
              role="img"
              aria-label="Conceptual radar field showing a single highlighted signal standing out from faint noise."
              className="micro-grid-local relative aspect-square w-full overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="absolute left-4 top-4 font-mono text-xs uppercase tracking-[0.14em] text-paper/50"
              >
                Sector 01
              </span>
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 font-mono text-xs uppercase tracking-[0.14em] text-paper/50"
              >
                Scope 360°
              </span>

              {/* Radar field */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 aspect-square w-[76%] -translate-x-1/2 -translate-y-1/2"
              >
                <div className="absolute inset-0 rounded-full border border-line" />
                <div className="absolute inset-[17%] rounded-full border border-line/80" />
                <div className="absolute inset-[34%] rounded-full border border-line/70" />

                {/* Outer ring ticks */}
                <span className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-paper/30" />
                <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 translate-y-1/2 bg-paper/30" />
                <span className="absolute left-0 top-1/2 h-px w-2 -translate-x-1/2 -translate-y-1/2 bg-paper/30" />
                <span className="absolute right-0 top-1/2 h-px w-2 -translate-y-1/2 translate-x-1/2 bg-paper/30" />

                {/* Axes + sweep, clipped to the outer ring */}
                <div className="absolute inset-0 overflow-hidden rounded-full">
                  <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line/80" />
                  <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-line/80" />
                  <span className="absolute left-1/2 top-1/2 h-full w-px -translate-x-1/2 -translate-y-1/2 rotate-45 bg-line/50" />
                  <span className="absolute left-1/2 top-1/2 h-full w-px -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-line/50" />

                  <span className="radar-sweep absolute left-1/2 top-1/2 h-px w-1/2 origin-left bg-paper/35">
                    <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-paper/80" />
                  </span>
                </div>

                {/* Background noise */}
                <span className="absolute left-[28%] top-[61%] h-1 w-1 rounded-full bg-paper/30" />
                <span className="absolute left-[39%] top-[26%] h-1 w-1 rounded-full bg-paper/25" />
                <span className="absolute left-[74%] top-[68%] h-1 w-1 rounded-full bg-paper/20" />

                {/* One clear signal */}
                <span className="absolute left-[66%] top-[34%] flex h-2 w-2 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                  <span className="radar-ping absolute h-8 w-8 rounded-full border border-signal/70" />
                  <span className="radar-ping radar-ping-delay absolute h-8 w-8 rounded-full border border-signal/50" />
                  <span className="relative h-2 w-2 rounded-full bg-signal shadow-[0_0_0_4px_rgba(225,29,72,0.16)]" />
                </span>
              </div>

              {/* Signal annotation */}
              <div
                aria-hidden="true"
                className="absolute left-[73%] top-[34%] flex -translate-y-1/2 items-center gap-2"
              >
                <span className="h-px w-4 bg-signal/80" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-paper/75">
                  Signal
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 border-t border-line/80">
              {stages.map((stage, index) => (
                <div
                  key={stage}
                  className={`px-4 py-3.5 ${
                    index > 0 ? "border-l border-line/80" : ""
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper/50">
                    0{index + 1}
                  </p>
                  <p className="mt-1 font-heading text-sm font-medium tracking-[-0.01em] text-paper">
                    {stage}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-5 flex items-center justify-between gap-4 pr-2.5 font-mono text-xs uppercase tracking-[0.14em] text-paper/50 sm:pr-3">
        <span className="text-paper/70">Fig. 01</span>
        <span className="flex items-center gap-2 text-right">
          <span aria-hidden="true" className="h-px w-6 bg-signal" />
          Noise, reduced to signal
        </span>
      </figcaption>
    </figure>
  );
}
