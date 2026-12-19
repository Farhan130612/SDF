import type { Metadata } from "next";
import { DonateFlowClient } from "@/components/DonateFlowClient";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Donate & Support SDF",
  description:
    "Support Sustainable Development Foundation programmes across health, education, agriculture, livelihoods and clean water.",
};

export default function DonatePage() {
  return (
    <>
      <PageHeader
        eyebrow="Support Sustainable Development"
        title="Donate to SDF Trust"
        description="Your contribution strengthens women-led collectives, rural schools, primary health outreach and clean water initiatives across India."
        breadcrumbs={[{ label: "Donate" }]}
        image={{
          src: "/images/sdf/women-artisan-stall.webp",
          alt: "Women artisans presenting handmade crafts supported by SDF programmes",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <DonateFlowClient />
      </section>
    </>
  );
}
