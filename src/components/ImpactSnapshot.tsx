import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getImpactData, type ImpactMetric } from "@/lib/content";
import { AnimatedStatValue, FadeIn } from "./MotionPrimitives";

export function ImpactSnapshot() {
  const { impactSnapshot } = getImpactData();
  const visibleMetrics = (impactSnapshot.metrics as ImpactMetric[]).filter((m) => m.enabled);

  if (visibleMetrics.length === 0) return null;

  return (
    <section aria-labelledby="impact-heading" className="bg-accent text-card">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <FadeIn>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-white/80">
                Impact in the field
              </p>
              <h2
                id="impact-heading"
                className="mt-1.5 font-serif text-[30px] font-medium leading-[1.15] text-white sm:text-[38px]"
              >
                Measurable reach across Indian communities
              </h2>
            </div>
            <Link
              href="/partner-with-us"
              className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-xl border border-white/25 bg-white/10 px-5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-white/20 lg:self-auto"
            >
              <span>Partner on field impact</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-10 sm:grid-cols-3 lg:grid-cols-6">
            {visibleMetrics.map((metric) => (
              <div key={metric.id} className="flex flex-col justify-between">
                <dt className="font-serif text-[34px] font-medium leading-none tracking-[-0.02em] text-white sm:text-[42px]">
                  <AnimatedStatValue value={metric.value} />
                </dt>
                <dd className="mt-3 text-[13px] leading-snug text-white/80">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </section>
  );
}
