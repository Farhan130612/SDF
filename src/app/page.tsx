import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { BeforeAfterCarousel } from "@/components/BeforeAfterCarousel";
import { CTABand } from "@/components/CTABand";
import { HeroSection } from "@/components/HeroSection";
import { IndiaPresenceMap } from "@/components/IndiaPresenceMap";
import { FadeIn } from "@/components/MotionPrimitives";
import { PartnersMarquee } from "@/components/PartnersMarquee";
import { ProgramsCarousel } from "@/components/ProgramsCarousel";
import {
  getImpactData,
  getNewsGalleryData,
  getProgramsData,
  getSiteData,
} from "@/lib/content";

const PARTNER_VOICES = [
  {
    initials: "DK",
    name: "Dharmendra Kumar",
    role: "Manager, Piramal Foundation",
    quote:
      "The Sustainable Development Foundation is a catalyst for change, driving impactful initiatives that empower communities and promote sustainable growth. Their unwavering commitment to innovation and inclusivity transforms lives and fosters long-term development.",
  },
  {
    initials: "SS",
    name: "Shwetabh Singh",
    role: "Agriculture Engineer, Northern Region Farm Machinery Training and Testing Institute",
    quote:
      "With a vision for a better tomorrow, the Sustainable Development Foundation bridges the gap in education, livelihood and health, fostering self-reliance and dignity.",
  },
];

export default function HomePage() {
  const site = getSiteData();
  const { programs } = getProgramsData();
  const { impactSnapshot, fieldRegions } = getImpactData();
  const { news } = getNewsGalleryData();

  return (
    <>
      {/* 1. Dynamic Hero (no star icon, real enhanced SDF photos, frosted glass updates card, floating thumbs) */}
      <HeroSection latestUpdates={news.slice(0, 2)} />

      {/* 2. Concise "Why SDF?" Overview + Real Event Showcase */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-tint text-accent">
                <Sprout className="h-5 w-5" strokeWidth={1.75} />
              </div>

              <h2 className="mt-4 font-serif text-[32px] font-medium leading-[1.14] tracking-[-0.015em] text-ink sm:text-[40px]">
                Why Sustainable Development Foundation?
              </h2>

              <p className="mt-4 text-[16px] leading-[1.7] text-ink-secondary">
                Established in 2014 by dedicated social workers, SDF is an autonomous, registered not-for-profit tackling root causes of poverty through village institutions, women&apos;s leadership and institutional partnerships across India.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-accent-hover active:scale-[0.98]"
                >
                  <span>View More</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  href="/about/approach"
                  className="inline-flex h-11 items-center rounded-full border border-hairline-strong bg-card px-5 text-[14px] font-medium text-ink transition-colors hover:bg-raised"
                >
                  Our Approach
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-hairline bg-card p-2.5 shadow-[0_14px_38px_rgba(17,24,21,0.08)]">
                <img
                  src="/images/sdf/climate-event-session.webp"
                  alt="Farmers attending SDF Integrated Climate Adaptation Program workshop"
                  width={1280}
                  height={960}
                  loading="eager"
                  decoding="async"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-[13px] text-ink-secondary">
                  <span>Integrated Climate Adaptation Program, SDF Field Training</span>
                  <span className="font-semibold text-accent">Est. 2014</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 3. Interactive Before / After Transformation Carousel */}
      <section className="border-t border-hairline bg-raised/50 py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <BeforeAfterCarousel />
          </FadeIn>
        </div>
      </section>

      {/* 4. Our Programs Carousel */}
      <section className="border-t border-hairline bg-card py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <ProgramsCarousel programs={programs} />
          </FadeIn>
        </div>
      </section>

      {/* 5. Accurate Interactive India Presence Map + Impact Snapshot */}
      <section className="border-t border-hairline bg-page py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <IndiaPresenceMap
              regions={fieldRegions}
              metrics={impactSnapshot.metrics}
            />
          </FadeIn>
        </div>
      </section>

      {/* 6. Partner & Community Voices */}
      <section className="border-t border-hairline bg-card py-14 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <p className="text-[13px] font-semibold text-accent">
                Partner Voices
              </p>
              <h2 className="mt-1 font-serif text-[28px] font-medium text-ink sm:text-[34px]">
                Reflections from institutional collaborators
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PARTNER_VOICES.map((voice) => (
                <figure
                  key={voice.name}
                  className="flex flex-col justify-between rounded-3xl border border-hairline bg-page p-6 sm:p-8"
                >
                  <blockquote className="font-serif text-[18px] leading-[1.6] text-ink">
                    &ldquo;{voice.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3.5 border-t border-hairline pt-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-white">
                      {voice.initials}
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-ink">
                        {voice.name}
                      </p>
                      <p className="text-[12.5px] font-medium text-accent">
                        {voice.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 7. Smooth Dual-Row Partners & Supporters Marquee */}
      <section className="border-t border-hairline bg-page py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-[13px] font-semibold text-accent">
                  Institutional Collaboration
                </p>
                <h2 className="mt-1 font-serif text-[30px] font-medium text-ink sm:text-[38px]">
                  Our Partners &amp; Supporters
                </h2>
              </div>
              <Link
                href="/about/partners"
                className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-hairline-strong bg-card px-5 text-[14px] font-medium text-ink hover:bg-raised sm:self-auto"
              >
                <span>All Partners</span>
                <ArrowRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
              </Link>
            </div>
          </FadeIn>
        </div>

        <PartnersMarquee />
      </section>

      {/* 8. Closing Collaboration Band */}
      <CTABand
        title="Collaborate on measurable grassroots impact"
        description={`Connect with ${site.organisation.fullName} for CSR programme partnerships, field reports or volunteering across India.`}
        primaryLabel="Partner With Us"
        primaryHref="/partner-with-us"
        secondaryLabel="Get Involved"
        secondaryHref="/get-involved"
      />
    </>
  );
}
