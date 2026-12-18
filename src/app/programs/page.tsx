import type { Metadata } from "next";
import { CTABand } from "@/components/CTABand";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { getProgramsData, getSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Explore SDF's eight development programmes across health, agriculture, education, livelihoods, gender, environment, community institutions, water and sanitation.",
};

export default function ProgramsOverviewPage() {
  const { shapingIntro, featuredTabs, featuredProjects, programs } = getProgramsData();
  const site = getSiteData();

  return (
    <>
      <PageHeader
        eyebrow="Eight integrated sectors"
        title="All programmes"
        description={site.whoWeAre.mission}
        breadcrumbs={[{ label: "Programmes" }]}
        image={{
          src: "/images/hero-field.jpg",
          alt: "Woman farmer tending green millet crops in morning sunlight in rural India",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <StaggerItem key={program.slug}>
              <ProgrammeCard program={program} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      <section className="border-t border-hairline bg-card py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-accent">
                Featured initiatives
              </p>
              <h2 className="mt-1.5 font-serif text-[28px] font-medium text-ink sm:text-[34px]">
                Shaping better futures
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-ink-secondary">
                {shapingIntro}
              </p>
            </div>
            <div className="mt-8">
              <FeaturedProjects tabs={featuredTabs} projects={featuredProjects} />
            </div>
          </FadeIn>
        </div>
      </section>

      <CTABand />
    </>
  );
}
