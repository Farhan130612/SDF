import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { LifecycleExplorer } from "@/components/LifecycleExplorer";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { PillarCard } from "@/components/PillarCard";
import { getSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How Sustainable Development Foundation partners with CSR teams, government agencies and village institutions to build self-sustaining communities.",
};

export default function ApproachPage() {
  const site = getSiteData();

  return (
    <>
      <PageHeader
        eyebrow="Methodology"
        title={site.approach.title}
        description={site.approach.intro}
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Our approach" },
        ]}
        image={{
          src: "/images/sdf/women-artisan-stall.webp",
          alt: "Women producer organisation members sorting graded millet and pulses together",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="font-serif text-[26px] font-medium text-ink">
                Collaborative, institutional implementation
              </h2>
              <p className="text-[15px] leading-[1.72] text-ink-secondary">
                {site.approach.intro}
              </p>
              <p className="text-[15px] leading-[1.72] text-ink-secondary">
                {site.approach.collaboration}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-hairline bg-card p-2 shadow-[0_6px_24px_rgba(26,25,22,0.05)]">
                <img
                  src="/images/sdf/village-water-pump.webp"
                  alt="Community rainwater harvesting pond and clean water filtration system"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-14">
          <h2 className="font-serif text-[24px] font-medium text-ink">
            Four core pillars
          </h2>
          <StaggerGrid className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.approach.pillars.map((pillar) => (
              <StaggerItem key={pillar.index}>
                <PillarCard
                  index={pillar.index}
                  title={pillar.title}
                  description={pillar.description}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="border-t border-hairline bg-card">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <FadeIn>
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-medium text-accent">
                Implementation cycle
              </p>
              <h2 className="mt-2 font-serif text-[28px] font-medium text-ink">
                How a field project runs
              </h2>
              <p className="mt-2 text-[15px] leading-[1.65] text-ink-secondary">
                Select any stage below to see how interventions transition from community assessment to local ownership.
              </p>
            </div>

            <LifecycleExplorer stages={site.approach.projectLifecycle} />

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/partner-with-us"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-medium text-card transition-colors duration-150 hover:bg-accent-hover"
              >
                <span>Partner with SDF</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/programs"
                className="inline-flex h-11 items-center rounded-xl border border-hairline bg-page px-5 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-raised"
              >
                Browse all programmes
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTABand />
    </>
  );
}
