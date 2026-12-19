import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, HeartHandshake, Mail, Users } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { getSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Support Sustainable Development Foundation through volunteering, professional opportunities and interest in programmes that strengthen women, livelihoods and sustainable communities.",
};

export default function GetInvolvedPage() {
  const site = getSiteData();

  return (
    <>
      <PageHeader
        eyebrow="Support · Volunteer · Careers"
        title="Get involved"
        description="Sustainable development needs people and organisations who believe in long-term community progress across health, education, agriculture, livelihoods, gender and the environment."
        breadcrumbs={[{ label: "Get involved" }]}
        image={{
          src: "/images/sdf/women-artisan-stall.webp",
          alt: "Women artisans crafting terracotta and handloom textiles in Odisha",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div id="support" className="rounded-2xl border border-hairline bg-card p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-accent">
                  <HeartHandshake className="h-5 w-5" strokeWidth={1.5} />
                  <span className="text-[13px] font-medium">Support our work</span>
                </div>
                <h2 className="mt-2 font-serif text-[24px] font-medium text-ink">
                  Support SDF programmes
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-ink-secondary">
                  Whether you are an individual donor, a foundation or an organisation, support SDF programmes in health, education, agriculture, livelihoods and clean water across India.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/donate"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-[14px] font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    <span>Go to Donate Page</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                  <a
                    href="mailto:chairman@sdftrust.org"
                    className="inline-flex h-11 items-center rounded-full border border-hairline-strong bg-page px-5 text-[14px] font-medium text-ink hover:bg-raised"
                  >
                    Email Office
                  </a>
                </div>
                {/* TODO: CLIENT TO SUPPLY donation bank account, UPI QR/ID, 80G & 12A status and numbers before enabling live payment processing */}
              </div>

              <div id="volunteer" className="rounded-2xl border border-hairline bg-card p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-accent">
                  <Users className="h-5 w-5" strokeWidth={1.5} />
                  <span className="text-[13px] font-medium">Volunteering</span>
                </div>
                <h2 className="mt-2 font-serif text-[22px] font-medium text-ink">
                  Volunteer with SDF
                </h2>
                <p className="mt-2 text-[14px] leading-[1.68] text-ink-secondary">
                  Your time, skills and willingness to work with communities can contribute to meaningful development activities across health, education, agriculture, livelihoods, gender and environmental initiatives. Connect with us via the form or write to{" "}
                  <a
                    href="mailto:hr@sdftrust.org"
                    className="font-medium text-accent underline underline-offset-2"
                  >
                    hr@sdftrust.org
                  </a>
                  .
                </p>
              </div>

              <div id="careers" className="rounded-2xl border border-hairline bg-card p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-accent">
                  <Briefcase className="h-5 w-5" strokeWidth={1.5} />
                  <span className="text-[13px] font-medium">Careers</span>
                </div>
                <h2 className="mt-2 font-serif text-[22px] font-medium text-ink">
                  Explore careers
                </h2>
                <p className="mt-2 text-[14px] leading-[1.68] text-ink-secondary">
                  Be part of an organisation working towards sustainable development and stronger community institutions. While there are no listed open roles right now, interested professionals can send their CV to{" "}
                  <a
                    href="mailto:hr@sdftrust.org"
                    className="font-medium text-accent underline underline-offset-2"
                  >
                    hr@sdftrust.org
                  </a>
                  .
                </p>
                <div className="mt-4">
                  <a
                    href="mailto:hr@sdftrust.org?subject=CV%20Submission%20-%20SDF"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-hairline bg-page px-4 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-raised"
                  >
                    <Mail className="h-4 w-4 text-accent" strokeWidth={1.5} />
                    <span>Send CV to hr@sdftrust.org</span>
                  </a>
                </div>
                <p className="mt-4 text-[12px] text-ink-muted">
                  Headquarters: {site.organisation.headquarters}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ContactForm
                defaultSubject="Donation and support enquiry"
                formTitle="Write to support SDF or volunteer"
                fallbackEmail="chairman@sdftrust.org"
              />
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
