import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-line"
    >
      <div className="mx-auto flex min-h-[70svh] w-full max-w-[1280px] items-center px-4 py-24 sm:px-6 sm:py-28 lg:px-10 lg:py-32">
        <div className="grid w-full gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-paper/60">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-signal" />
              {site.contact.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="mt-5 max-w-[15ch] font-heading text-3xl font-medium leading-[1.05] tracking-[-0.035em] text-paper sm:text-4xl lg:text-5xl"
            >
              {site.contact.title}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-paper/65">
              {site.contact.body}
            </p>
          </Reveal>

          <Reveal
            delay={100}
            className="w-full lg:col-span-5 lg:max-w-md lg:justify-self-end"
          >
            <a
              href={`mailto:${site.email}`}
              className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 ease-signal hover:border-paper/25 hover:bg-paper/[0.03] sm:p-7"
            >
              <span className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-paper/55">
                  {site.contact.cardLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="contact-arrow flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-obsidian text-paper"
                >
                  <ArrowUpRight size={16} weight="bold" />
                </span>
              </span>

              <span className="mt-8 break-all font-heading text-lg font-medium tracking-[-0.02em] text-paper sm:text-xl xl:text-2xl">
                {site.email}
              </span>
              <span className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-paper/50">
                {site.contact.cardNote}
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
