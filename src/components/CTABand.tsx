import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";

export function CTABand({
  title = "Partner with SDF on measurable community programmes",
  description = "We work with corporate CSR teams, philanthropic foundations, government agencies and individual supporters to deliver long-term community institutions across India.",
  primaryLabel = "Partner with us",
  primaryHref = "/partner-with-us",
  secondaryLabel = "Contact SDF",
  secondaryHref = "/contact",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="border-t border-hairline bg-raised/60">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <FadeIn>
          <div className="flex flex-col justify-between gap-8 rounded-3xl border border-hairline bg-card p-7 shadow-[0_8px_28px_rgba(26,25,22,0.05)] sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[28px] font-medium leading-[1.18] tracking-[-0.015em] text-ink sm:text-[34px]">
                {title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-ink-secondary">
                {description}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href={primaryHref}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-medium text-card transition-colors duration-150 ease-unslop hover:bg-accent-hover active:scale-[0.98]"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex h-11 items-center rounded-xl border border-hairline bg-raised px-5 text-[14px] font-medium text-ink transition-colors duration-150 ease-unslop hover:bg-page active:scale-[0.98]"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
