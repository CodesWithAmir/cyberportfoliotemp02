"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { useLenis } from "lenis/react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { BrandMark } from "@/components/brand-mark";
import { site } from "@/lib/site";

const SECTION_IDS = site.nav.map((item) => item.id);
type SectionId = (typeof SECTION_IDS)[number];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("overview");
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const lenis = useLenis();

  // Track the section sitting in the upper-middle reading band.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((node): node is HTMLElement => node !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId);
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock the page behind the full-screen mobile menu.
  useEffect(() => {
    if (!open) return;

    wasOpenRef.current = true;
    lenis?.stop();

    const main = document.getElementById("main-content");
    const footer = document.getElementById("site-footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onDesktop);

    return () => {
      lenis?.start();
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onDesktop);
    };
  }, [open, lenis]);

  // Return keyboard focus to the toggle after the menu closes.
  useEffect(() => {
    if (open || !wasOpenRef.current) return;
    wasOpenRef.current = false;
    toggleRef.current?.focus({ preventScroll: true });
  }, [open]);

  const navigateFromMenu = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setOpen(false);
    window.history.replaceState(null, "", href);

    if (lenis) {
      lenis.start();
      lenis.scrollTo(href, { offset: 0, duration: 1.1, force: true });
      return;
    }

    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5 lg:px-10">
        <div className="relative mx-auto flex h-14 max-w-[1280px] items-center justify-between rounded-2xl border border-line bg-surface/90 px-3 shadow-[0_16px_48px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl supports-[backdrop-filter]:bg-surface/75 sm:h-15 sm:px-4">
          <a
            href="#overview"
            aria-label={`${site.name}, back to overview`}
            onClick={(event) => {
              if (open) navigateFromMenu(event, "#overview");
            }}
            className="flex shrink-0 items-center gap-2.5 rounded-lg"
          >
            <BrandMark className="h-8 w-8 shrink-0" />
            <span className="flex flex-col">
              <span className="font-heading text-sm font-medium leading-none tracking-[-0.01em] text-paper">
                {site.name}
              </span>
              <span className="mt-1.5 font-mono text-xs uppercase leading-none tracking-[0.14em] text-paper/50">
                Security operations
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
          >
            {site.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ease-signal ${
                    isActive
                      ? "text-paper"
                      : "text-paper/60 hover:text-paper"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal transition-opacity duration-200 ease-signal ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href="#contact"
              className="hidden h-9 items-center gap-1.5 rounded-lg border border-line px-3.5 text-sm font-medium text-paper/85 transition-colors duration-200 ease-signal hover:border-paper/25 hover:bg-paper/5 hover:text-paper lg:inline-flex"
            >
              Get in touch
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((current) => !current)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-paper transition-colors duration-200 ease-signal hover:bg-paper/5 lg:hidden"
            >
              <span
                aria-hidden="true"
                className="relative block h-4 w-5 overflow-hidden"
              >
                <span
                  className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-200 ease-signal ${
                    open ? "translate-y-[7.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-200 ease-signal ${
                    open ? "-translate-y-[7.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        data-open={open}
        data-lenis-prevent
        aria-hidden={!open}
        inert={!open}
        className="mobile-menu fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-obsidian/95 px-4 pb-8 pt-28 backdrop-blur-2xl sm:px-6 lg:hidden"
      >
        <nav aria-label="Mobile primary" className="flex flex-col">
          {site.nav.map((item, index) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(event) => navigateFromMenu(event, item.href)}
              className="mobile-menu-link flex items-baseline gap-4 rounded-lg border-b border-line/80 py-5"
              style={
                { "--menu-delay": `${80 + index * 60}ms` } as CSSProperties
              }
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-paper/50">
                0{index + 1}
              </span>
              <span className="font-heading text-4xl font-medium tracking-[-0.03em] text-paper sm:text-5xl">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <div
          className="mobile-menu-link mt-auto pt-14"
          style={{ "--menu-delay": "300ms" } as CSSProperties}
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-paper/50">
            Direct line
          </p>
          <a
            href={`mailto:${site.email}`}
            onClick={() => setOpen(false)}
            className="mt-2.5 inline-flex rounded-md font-heading text-lg font-medium tracking-[-0.01em] text-paper underline decoration-line underline-offset-[6px] transition-colors duration-200 ease-signal hover:decoration-paper/50"
          >
            {site.email}
          </a>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-paper/50">
            Detection / Response / Resilience
          </p>
        </div>
      </div>
    </>
  );
}
