import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Sustainable Development Foundation (SDF) website visitors and enquiry submissions.",
};

export default function PrivacyPage() {
  const site = getSiteData();

  return (
    <>
      <PageHeader
        eyebrow="Legal notice"
        title="Privacy policy"
        description="How Sustainable Development Foundation handles enquiry information submitted through this website."
        breadcrumbs={[{ label: "Privacy policy" }]}
      />

      <section className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="space-y-6 rounded-2xl border border-hairline bg-card p-6 sm:p-10 text-[15px] leading-[1.7] text-ink-secondary">
          {/* TODO: CLIENT TO REVIEW legal text before production launch */}
          <div>
            <h2 className="text-[18px] font-medium text-ink">
              1. Information we collect
            </h2>
            <p className="mt-2">
              {site.organisation.fullName} (SDF) only collects contact details that you voluntarily provide through our contact, partnership, or document request forms, such as your name, email address, optional phone number, and message content.
            </p>
          </div>

          <div>
            <h2 className="text-[18px] font-medium text-ink">
              2. No third-party tracking cookies by default
            </h2>
            <p className="mt-2">
              This website does not load third-party advertising trackers, behavioural analytics cookies, or browser localStorage tracking dependencies for core site navigation.
            </p>
          </div>

          <div>
            <h2 className="text-[18px] font-medium text-ink">
              3. How submitted enquiries are used
            </h2>
            <p className="mt-2">
              Details sent via enquiry forms or direct email are used solely to respond to partnership, volunteering, career, donor, or programme information requests. SDF does not sell or rent contact records to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-[18px] font-medium text-ink">
              4. Contact for privacy queries
            </h2>
            <p className="mt-2">
              To update or request removal of submitted correspondence, write to{" "}
              <a
                href="mailto:chairman@sdftrust.org"
                className="font-medium text-accent underline underline-offset-2"
              >
                chairman@sdftrust.org
              </a>{" "}
              or write to {site.organisation.headquarters}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
