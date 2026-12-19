import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { getSiteData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sustainable Development Foundation in Dwarka, Delhi, to learn about its programmes, explore development partnerships or connect with the organisation's team.",
};

export default function ContactPage() {
  const site = getSiteData();
  const publicPhone = site.organisation.phones.find((p) => p.showPublicly);

  return (
    <>
      <PageHeader
        eyebrow="Dwarka, New Delhi"
        title="Let's Connect and Build Sustainable Communities"
        description="Have a question about our programmes, partnership opportunities or work in the community? Connect with Sustainable Development Foundation to learn more or explore ways to work together."
        breadcrumbs={[{ label: "Contact" }]}
        image={{
          src: "/images/sdf/rural-women-crafts.webp",
          alt: "Women self-help group members reviewing project records together",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm
                defaultSubject="General enquiry"
                formTitle="Contact SDF"
                fallbackEmail="chairman@sdftrust.org"
              />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-hairline bg-card p-6 sm:p-8 space-y-5">
                <h2 className="font-serif text-[22px] font-medium text-ink">
                  Office and contact details
                </h2>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                  <div>
                    <p className="text-[12px] font-medium text-ink-muted">Headquarters</p>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-ink">
                      {site.organisation.headquarters}
                    </p>
                    {/* TODO: CLIENT TO CONFIRM exact suite detail: B9, 3rd Floor, Near Dwarka More, Sector 15 */}
                  </div>
                </div>

                {publicPhone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                    <div>
                      <p className="text-[12px] font-medium text-ink-muted">Phone</p>
                      <a
                        href={`tel:${publicPhone.number.replace(/\s+/g, "")}`}
                        className="mt-0.5 block text-[14px] font-semibold text-ink tabular-nums hover:text-accent"
                      >
                        {publicPhone.number}
                      </a>
                      {/* TODO: CLIENT TO CONFIRM primary phone number between +91 9289222127 and +91 8448556360 */}
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-ink-muted">Emails</p>
                    <ul className="mt-1 space-y-1.5 text-[14px]">
                      {site.organisation.emails.map((item) => (
                        <li key={item.address}>
                          <a
                            href={`mailto:${item.address}`}
                            className="font-medium text-ink hover:text-accent break-all"
                          >
                            {item.address}
                          </a>
                          <span className="ml-2 text-[12px] text-ink-muted">
                            ({item.label})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                  <div>
                    <p className="text-[12px] font-medium text-ink-muted">Office hours</p>
                    <p className="mt-0.5 text-[14px] text-ink-secondary">
                      Monday to Friday, weekday office correspondence
                    </p>
                    {/* TODO: CLIENT TO SUPPLY exact office hours */}
                  </div>
                </div>

                <div className="border-t border-hairline pt-4">
                  <a
                    href={site.organisation.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-accent hover:text-accent-hover"
                  >
                    <span>Instagram {site.organisation.instagram.handle}</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-hairline bg-card p-6">
                <p className="text-[12px] font-medium text-accent">Location map</p>
                <h3 className="mt-1 font-serif text-[18px] font-medium text-ink">
                  Sector-15, Dwarka, New Delhi 110059
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-secondary">
                  Located near Dwarka More Metro Station in West Delhi. Open directions directly in OpenStreetMap or Google Maps.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href="https://www.openstreetmap.org/search?query=Dwarka%20Sector%2015%20New%20Delhi%20110059"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-hairline bg-page px-3.5 text-[13px] font-medium text-ink hover:bg-raised"
                  >
                    <span>OpenStreetMap</span>
                    <ExternalLink className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
                  </a>
                  <a
                    href="https://maps.google.com/?q=Near+Dwarka+More+Sector+15+Dwarka+New+Delhi+110059"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-hairline bg-page px-3.5 text-[13px] font-medium text-ink hover:bg-raised"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
