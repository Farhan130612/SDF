import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { getNewsGalleryData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources and Publications",
  description:
    "Institutional documents, annual reports, brochures and publications from Sustainable Development Foundation (SDF).",
};

export default function ResourcesPage() {
  const { resources } = getNewsGalleryData();

  return (
    <>
      <PageHeader
        eyebrow="Documents and reports"
        title="Resources and publications"
        description="Institutional records, annual activity summaries and thematic brochures for CSR evaluation and public review."
        breadcrumbs={[{ label: "Resources & Publications" }]}
        image={{
          src: "/images/sdf/farmer-drone-training.webp",
          alt: "Rural schoolchildren reading illustrated books inside a sunlit village library",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-hairline bg-card p-6 sm:p-8">
                <p className="text-[13px] font-medium text-accent">
                  Documents available on request
                </p>
                <h2 className="mt-2 font-serif text-[24px] font-medium text-ink">
                  Request institutional publications
                </h2>
                <p className="mt-3 text-[15px] leading-[1.68] text-ink-secondary">
                  {resources.notice}
                </p>

                {/* TODO: Add direct PDF download links when client supplies annual reports, audited financials, 80G/12A, CSR-1 and brochures */}
                <ul className="mt-6 space-y-3">
                  {resources.requestedDocumentTypes.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-3 rounded-xl border border-hairline bg-page px-4 py-3.5 text-[14px] font-medium text-ink"
                    >
                      <FileText className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ContactForm
                defaultSubject="Document or publication request"
                formTitle="Request a report or publication"
                fallbackEmail="chairman@sdftrust.org"
              />
            </div>
          </div>
        </FadeIn>
      </section>

      <CTABand />
    </>
  );
}
