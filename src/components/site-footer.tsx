import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { Terminal } from "@/components/terminal";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="relative border-t border-line">
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-6 pt-16 sm:px-6 sm:pt-20 lg:px-10 lg:pb-8">
        <Terminal />

        <div className="mt-6 flex flex-col gap-4 font-mono text-xs uppercase tracking-[0.14em] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.year} {site.name}
          </p>
          <p className="hidden md:block">{site.footerNote}</p>
          <a
            href="#overview"
            className="inline-flex items-center gap-2 self-start rounded-md text-paper/65 transition-colors duration-200 ease-signal hover:text-paper sm:self-auto"
          >
            Back to top
            <ArrowUp size={12} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
