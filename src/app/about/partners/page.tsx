import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { FadeIn } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { PartnerLogoGrid } from "@/components/PartnerLogoGrid";
import { getSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Partners and Supporters",
  description:
    "Institutional, corporate CSR and foundation partners collaborating with Sustainable Development Foundation (SDF).",
};

export default function PartnersPage() {
  const site = getSiteData();

  return (
    <>
      <PageHeader
        eyebrow="CSR & Institutional Collaboration"
        title="Our partners and supporters"
        description="SDF collaborates with corporate CSR foundations, government agencies, international organisations, foundations and individual philanthropists."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Our partners" },
        ]}
        image={{
          src: "/images/sdf/climate-event-session.webp",
          alt: "Solar-powered rural community learning centre supported through institutional partnerships",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="max-w-3xl space-y-4">
            <h2 className="font-serif text-[26px] font-medium text-ink">
              Recognised funding partners
            </h2>
            <p className="text-[15px] leading-[1.72] text-ink-secondary">
              {site.approach.collaboration}
            </p>
          </div>

          <div className="mt-8">
            <PartnerLogoGrid />
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-2xl border border-hairline bg-card p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-serif text-[22px] font-medium text-ink">
                Partner types we collaborate with
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-3 text-[14px] text-ink-secondary sm:grid-cols-2">
                <li className="rounded-xl border border-hairline bg-page px-4 py-3.5 font-medium text-ink">
                  Corporate Social Responsibility (CSR) foundations
                </li>
                <li className="rounded-xl border border-hairline bg-page px-4 py-3.5 font-medium text-ink">
                  Central and state government agencies
                </li>
                <li className="rounded-xl border border-hairline bg-page px-4 py-3.5 font-medium text-ink">
                  Philanthropic and international organisations
                </li>
                <li className="rounded-xl border border-hairline bg-page px-4 py-3.5 font-medium text-ink">
                  Individual philanthropists and collectives
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  href="/partner-with-us"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-medium text-card transition-colors duration-150 hover:bg-accent-hover"
                >
                  <span>Explore partnership opportunities</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src="/images/sdf/organic-farming.webp"
                alt="Women farmers examining drip-irrigated crops on a demonstration farm"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </FadeIn>
      </section>

      <CTABand />
    </>
  );
}
