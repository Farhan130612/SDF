import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="max-w-xl rounded-2xl border border-hairline bg-card p-8 sm:p-10">
        <p className="text-[13px] font-medium text-accent">Error 404</p>
        <h1 className="mt-2 font-serif text-[32px] font-normal leading-tight text-ink sm:text-[40px]">
          Page not found
        </h1>
        <p className="mt-3 text-[15px] leading-[1.6] text-ink-secondary">
          The page you requested may have moved to a new section on the redesigned Sustainable Development Foundation website.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-[14px] font-medium text-card transition-colors duration-150 hover:bg-accent-hover"
          >
            <span>Return to Home</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <Link
            href="/programs"
            className="inline-flex h-11 items-center rounded-lg border border-hairline bg-page px-5 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-raised"
          >
            Browse programmes
          </Link>
        </div>
      </div>
    </section>
  );
}
