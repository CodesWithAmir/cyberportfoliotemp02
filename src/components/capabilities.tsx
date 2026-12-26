import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative mx-auto w-full max-w-[1280px] px-4 py-24 sm:px-6 sm:py-28 lg:px-10 lg:py-36"
    >
      <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-paper/60">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-signal" />
            02 / Capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="mt-5 max-w-[16ch] font-heading text-3xl font-medium leading-[1.05] tracking-[-0.035em] text-paper sm:text-4xl lg:text-5xl"
          >
            A sharper signal at every layer.
          </h2>
        </div>
        <p className="max-w-md text-base leading-7 text-paper/65 lg:col-span-5 lg:justify-self-end">
          From the first alert to the final report, I build the practices and
          tooling that shorten the distance between detection and response.
        </p>
      </Reveal>

      <ol className="mt-14 border-t border-line sm:mt-16">
        {site.capabilities.map((item, index) => (
          <Reveal
            as="li"
            key={item.title}
            delay={index * 60}
            className="grid gap-4 border-b border-line py-7 sm:grid-cols-12 sm:gap-6 sm:py-8 lg:py-9"
          >
            <div className="sm:col-span-1">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-paper/50">
                0{index + 1}
              </span>
            </div>

            <div className="sm:col-span-4">
              <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-paper sm:text-2xl">
                {item.title}
              </h3>
            </div>

            <div className="sm:col-span-7">
              <p className="max-w-2xl text-base leading-7 text-paper/65">
                {item.description}
              </p>
              <ul
                aria-label={`${item.title} tools and topics`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-line px-2.5 py-1 font-mono text-xs uppercase tracking-[0.12em] text-paper/55"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
