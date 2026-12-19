import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { getProgramsData, getSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "Learn about Sustainable Development Foundation, established in 2014, and its integrated approach to women's empowerment, community institutions and sustainable development.",
};

export default function AboutPage() {
  const site = getSiteData();
  const { programs } = getProgramsData();

  return (
    <>
      <PageHeader
        eyebrow="Established 2014 · New Delhi"
        title="Who we are"
        description={site.whoWeAre.summary}
        breadcrumbs={[{ label: "About" }, { label: "Who we are" }]}
        image={{
          src: site.whoWeAre.image.src,
          alt: site.whoWeAre.image.alt,
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <h2 className="font-serif text-[26px] font-medium text-ink sm:text-[32px]">
                {site.whoWeAre.welcomeHeading}
              </h2>
              {site.whoWeAre.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[15px] leading-[1.72] text-ink-secondary">
                  {p}
                </p>
              ))}

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  href="/about/approach"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-medium text-card transition-colors duration-150 hover:bg-accent-hover"
                >
                  <span>Explore our approach</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/about/partners"
                  className="inline-flex h-11 items-center rounded-xl border border-hairline bg-card px-5 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-raised"
                >
                  Our partners
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-hairline bg-card p-2.5 shadow-[0_6px_24px_rgba(26,25,22,0.05)]">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-raised">
                  <img
                    src="/images/sdf/climate-event-session.webp"
                    alt="Rural solar-powered community learning centre surrounded by greenery"
                    width={1200}
                    height={750}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="px-3 py-3 text-[13px] text-ink-muted">
                  Village self-help groups and community institutions sit at the centre of SDF&apos;s model.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="border-t border-hairline bg-card">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <FadeIn>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-hairline bg-page p-7 sm:p-8">
                <p className="text-[13px] font-medium text-accent">Mission</p>
                <h2 className="mt-2 font-serif text-[24px] font-medium text-ink">
                  Our mission
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-ink-secondary">
                  {site.whoWeAre.mission}
                </p>
              </div>
              <div className="rounded-2xl border border-hairline bg-page p-7 sm:p-8">
                <p className="text-[13px] font-medium text-earth">Vision</p>
                <h2 className="mt-2 font-serif text-[24px] font-medium text-ink">
                  Our vision
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-ink-secondary">
                  {site.whoWeAre.vision}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-hairline bg-page">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <FadeIn>
            <div className="rounded-2xl border border-hairline bg-card p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <FileCheck2 className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                <div>
                  <h2 className="font-serif text-[24px] font-medium text-ink">
                    Registration and governance
                  </h2>
                  <p className="mt-2 max-w-3xl text-[15px] leading-[1.68] text-ink-secondary">
                    {site.organisation.registrationLine}. SDF operates as an autonomous, not-for-profit organisation headquartered in Dwarka, New Delhi.
                  </p>
                </div>
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-[12px] font-medium text-ink-muted">Legal entity</dt>
                  <dd className="mt-1 text-[14px] font-semibold text-ink">
                    {site.organisation.type}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-ink-muted">Registration date</dt>
                  <dd className="mt-1 text-[14px] font-semibold text-ink tabular-nums">
                    16 September 2014
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-ink-muted">Governing statute</dt>
                  <dd className="mt-1 text-[14px] font-semibold text-ink">
                    Indian Trust Registration Act 1882
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-ink-muted">Headquarters</dt>
                  <dd className="mt-1 text-[14px] font-semibold text-ink">
                    {site.organisation.headquarters}
                  </dd>
                </div>
              </dl>
              {/* TODO: Publish confirmed Registration No. (3064), NGO Darpan ID (DL/2019/0225169), and confirmed board leadership names once client signs off */}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-hairline bg-card">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-serif text-[26px] font-medium text-ink">
                Programme areas summary
              </h2>
              <p className="mt-1.5 text-[15px] text-ink-secondary">
                Eight thematic areas delivering integrated grassroots support.
              </p>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent hover:text-accent-hover"
            >
              <span>All programmes</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((prog) => (
              <StaggerItem key={prog.slug}>
                <ProgrammeCard program={prog} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CTABand />
    </>
  );
}
