import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="relative z-10 flex min-h-svh flex-col items-center justify-center px-6 py-24 text-center">
      <BrandMark className="h-12 w-12" />

      <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-paper/55">
        Error 404 / Signal lost
      </p>
      <h1 className="mt-4 max-w-[12ch] font-heading text-4xl font-medium leading-[1.05] tracking-[-0.035em] text-paper sm:text-5xl">
        This route went dark.
      </h1>
      <p className="mt-5 max-w-md text-base leading-7 text-paper/65">
        The page you’re looking for doesn’t exist or has moved. Head back to
        the overview to pick up the signal.
      </p>

      <Link
        href="/"
        className="btn-signal mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-base font-medium text-white"
      >
        <ArrowLeft size={16} weight="bold" aria-hidden="true" />
        Back to overview
      </Link>
    </main>
  );
}
