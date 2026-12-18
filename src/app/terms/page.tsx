import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for Sustainable Development Foundation (SDF) public website.",
};

export default function TermsPage() {
  const site = getSiteData();

  return (
    <>
      <PageHeader
        eyebrow="Legal notice"
        title="Terms of use"
        description="General conditions governing the use of information published on the Sustainable Development Foundation website."
        breadcrumbs={[{ label: "Terms of use" }]}
      />

      <section className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="space-y-6 rounded-2xl border border-hairline bg-card p-6 sm:p-10 text-[15px] leading-[1.7] text-ink-secondary">
          {/* TODO: CLIENT TO REVIEW legal text before production launch */}
          <div>
            <h2 className="text-[18px] font-medium text-ink">
              1. Informational purpose
            </h2>
            <p className="mt-2">
              This website provides public information about the programmes, mission, and institutional background of {site.organisation.fullName} (SDF), {site.organisation.registrationLine}.
            </p>
          </div>

          <div>
            <h2 className="text-[18px] font-medium text-ink">
              2. Accuracy and verification
            </h2>
            <p className="mt-2">
              Programme descriptions and impact figures are maintained from official SDF materials. Corporate CSR teams and institutional grant-makers should confirm project-specific compliance documents directly with the trust office before formal filings.
            </p>
          </div>

          <div>
            <h2 className="text-[18px] font-medium text-ink">
              3. External links
            </h2>
            <p className="mt-2">
              Links to external platforms such as Instagram or map providers are included for convenience. SDF is not responsible for the availability or privacy practices of external services.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
