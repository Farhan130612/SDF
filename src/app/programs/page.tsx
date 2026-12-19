import type { Metadata } from "next";
import { CTABand } from "@/components/CTABand";
import { PageHeader } from "@/components/PageHeader";
import { ProgramsExplorerClient } from "@/components/ProgramsExplorerClient";
import { getProgramsData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Programs",
  description:
    "Impact-driven initiatives across health, agriculture, education, livelihoods, gender, environment, community institutions, and water and sanitation.",
};

export default function ProgramsOverviewPage() {
  const { programs } = getProgramsData();

  return (
    <>
      <PageHeader
        eyebrow="Impact-Driven Initiatives"
        title="Our Programs"
        description="Impact-driven initiatives targeting the most critical challenges facing our communities today across eight integrated sectors."
        breadcrumbs={[{ label: "Programs" }]}
        image={{
          src: "/images/sdf/school-handwashing.webp",
          alt: "Community health worker and outreach initiatives across rural India",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ProgramsExplorerClient programs={programs} />
      </section>

      <CTABand />
    </>
  );
}
