import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { DecodeText } from "@/components/decode-text";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import { site } from "@/lib/site";

export function Projects() {
  const { projects } = site;
  const total = String(projects.dossiers.length).padStart(2, "0");

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative mx-auto w-full max-w-[1280px] px-4 py-24 sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-paper/60">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-signal" />
            {projects.eyebrow}
          </p>
          <h2
            id="projects-heading"
            className="mt-5 font-heading text-3xl font-medium leading-[1.05] tracking-[-0.035em] text-paper sm:text-4xl lg:text-5xl"
          >
            <DecodeText
              as="span"
              text={projects.titleLines[0]}
              className="block"
              seed={3}
              delay={120}
              caret={false}
            />
            <span className="block">
              <DecodeText
                as="span"
                text={projects.titleLines[1]}
                seed={4}
                delay={240}
                caret={false}
              />
              <span className="text-signal">.</span>
            </span>
          </h2>
        </div>
        <p className="max-w-md text-base leading-7 text-paper/65 lg:col-span-5 lg:justify-self-end">
          {projects.intro}
        </p>
      </Reveal>

      <Reveal
        delay={80}
        className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-line py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45 sm:mt-14"
      >
        <span>
          Archive <span className="text-paper/75">{total} dossiers</span>
        </span>
        <span className="hidden sm:inline">
          Clearance <span className="text-paper/75">Public</span>
        </span>
        <span>
          Index <span className="text-paper/75">01—{total}</span>
        </span>
      </Reveal>

      <ul className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-3">
        {projects.dossiers.map((dossier, index) => (
          <Reveal
            as="li"
            key={dossier.id}
            delay={index * 90}
            className="h-full"
          >
            <TiltCard className="dossier group h-full border border-line bg-surface hover:border-paper/20">
              <div className="relative z-[1] flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-paper/45">
                    Case file {dossier.fileNo} / {total}
                  </span>
                  <span className="inline-flex items-center gap-2 text-paper/65">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-signal"
                    />
                    Declassified
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-4 border-t border-dashed border-line"
                />

                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45">
                  Classification // {dossier.classification}
                </p>
                <h3 className="mt-2.5 font-heading text-2xl font-medium leading-tight tracking-[-0.03em] text-paper xl:text-[1.75rem]">
                  <DecodeText
                    text={dossier.name}
                    delay={140 + index * 90}
                    seed={index + 1}
                  />
                </h3>
                <p className="mt-3.5 text-sm leading-6 text-paper/65">
                  {dossier.summary}
                </p>

                <div className="mt-6 flex flex-1 flex-col justify-end">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/40">
                    {dossier.tagLabel}
                  </p>
                  <ul
                    aria-label={`${dossier.name} ${dossier.tagLabel.toLowerCase()}`}
                    className="mt-2.5 flex flex-wrap gap-1.5"
                  >
                    {dossier.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-paper/60"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-dashed border-line pt-4 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-paper/40">Ref // {dossier.ref}</span>
                  {dossier.repo ? (
                    <a
                      href={dossier.repo.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group/link inline-flex items-center gap-1.5 rounded-md text-paper/75 transition-colors duration-200 ease-signal hover:text-paper"
                    >
                      Open repository
                      <ArrowUpRight
                        size={13}
                        weight="bold"
                        aria-hidden="true"
                        className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-signal motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5"
                      />
                    </a>
                  ) : (
                    <span className="text-paper/40">Source // on request</span>
                  )}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
