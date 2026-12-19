import type { Metadata } from "next";
import { CheckCircle2, FileText } from "lucide-react";
import { CSRPartnershipMatcher } from "@/components/CSRPartnershipMatcher";
import { ContactForm } from "@/components/ContactForm";
import { LifecycleExplorer } from "@/components/LifecycleExplorer";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { PartnerLogoGrid } from "@/components/PartnerLogoGrid";
import { PillarCard } from "@/components/PillarCard";
import { getProgramsData, getSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Partner with Sustainable Development Foundation on integrated programmes supporting women's empowerment, rural livelihoods, education, healthcare and sustainable community development.",
};

export default function PartnerWithUsPage() {
  const site = getSiteData();
  const { programs } = getProgramsData();

  return (
    <>
      <PageHeader
        eyebrow="CSR & Institutional Collaboration"
        title="Partner with SDF to Build Sustainable Communities"
        description={site.approach.collaboration}
        breadcrumbs={[{ label: "Partner with us" }]}
        image={{
          src: "/images/sdf/climate-event-session.webp",
          alt: "Solar-powered rural community learning centre surrounded by saplings",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <CSRPartnershipMatcher programs={programs} />
        </FadeIn>
      </section>

      <section className="border-t border-hairline bg-card">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-accent">
                What you can expect
              </p>
              <h2 className="mt-2 font-serif text-[28px] font-medium text-ink">
                Strong local institutions, lasting outcomes
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.68] text-ink-secondary">
                {site.approach.intro}
              </p>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

      <section className="border-t border-hairline bg-page">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <FadeIn>
            <div className="mb-8 max-w-2xl">
              <p className="text-[13px] font-medium text-accent">
                Partnership process
              </p>
              <h2 className="mt-2 font-serif text-[26px] font-medium text-ink">
                How a field partnership works
              </h2>
            </div>

            <LifecycleExplorer stages={site.approach.projectLifecycle} />

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="rounded-2xl border border-hairline bg-card p-6 sm:p-8">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-accent" strokeWidth={1.5} />
                    <h3 className="font-serif text-[20px] font-medium text-ink">
                      Documents available on request
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink-secondary">
                    CSR and institutional teams can request trust registration records, programme proposals and reports through the partnership form.
                  </p>
                  {/* TODO: Update items below once client confirms registration numbers, 80G/12A, CSR-1, FCRA and annual reports */}
                  <ul className="mt-4 space-y-2.5 text-[14px] text-ink-secondary">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
                      <span>Trust deed registration record (Indian Trust Act 1882, 16 Sep 2014)</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
                      <span>Programme concept notes and district implementation scope</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
                      <span>Annual reports and compliance filings upon request</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="mb-3 font-serif text-[20px] font-medium text-ink">
                    Existing funding partners
                  </h3>
                  <PartnerLogoGrid />
                </div>
              </div>

              <div className="lg:col-span-6">
                <ContactForm
                  defaultSubject="CSR or institutional partnership"
                  formTitle="Explore Partnership Opportunities"
                  fallbackEmail="chairman@sdftrust.org"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
