import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BeforeAfterCarousel } from "@/components/BeforeAfterCarousel";
import { CTABand } from "@/components/CTABand";
import { HorizontalProgramsTrack } from "@/components/HorizontalProgramsTrack";
import { IndiaParallaxHero } from "@/components/IndiaParallaxHero";
import { FadeIn } from "@/components/MotionPrimitives";
import { PartnersMarquee } from "@/components/PartnersMarquee";
import { ScrollStatement } from "@/components/ScrollStatement";
import { StateImpactExplorer } from "@/components/StateImpactExplorer";
import { VillageEcosystem } from "@/components/VillageEcosystem";
import { getProgramsData, getSiteData } from "@/lib/content";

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

  return (
    <>
      {/* 1. Full-Screen Living SDF India & Regional 3D Zoom Hero (zero mobile overlap) */}
      <IndiaParallaxHero />

      {/* 2. Progressive Word-by-Word Scroll Statement */}
      <ScrollStatement />

      {/* 3. Interactive State-by-State Impact Map (All 17 active states across North, East/NE, West/Central) */}
      <StateImpactExplorer />

      {/* 4. Interactive Circular 3D Village Ecosystem Diorama */}
      <VillageEcosystem />

      {/* 5. Scroll-Linked Horizontal Programmes Gallery (swipe carousel on mobile) */}
      <HorizontalProgramsTrack programs={programs} />

      {/* 6. Compact Before / After Field Transformation Showcase */}
      <section className="border-t border-hairline bg-raised py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <BeforeAfterCarousel />
          </FadeIn>
        </div>
      </section>

      {/* 7. Partner Voices & Dual-Row Official Logos Marquee (26 sponsors) */}
      <section className="border-t border-hairline bg-card py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-earth">
                Partner Voices
              </p>
              <h2 className="mt-1.5 font-serif text-[28px] font-medium text-ink sm:text-[36px]">
                Reflections from institutional collaborators
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PARTNER_VOICES.map((voice) => (
                <figure
                  key={voice.name}
                  className="flex flex-col justify-between rounded-3xl border border-hairline bg-page p-6 sm:p-8"
                >
                  <blockquote className="font-serif text-[18px] leading-[1.6] text-ink">
                    &ldquo;{voice.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3.5 border-t border-hairline pt-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-[#faf7f2]">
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

          <FadeIn>
            <div className="mb-8 mt-16 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-earth">
                  Institutional Collaboration
                </p>
                <h2 className="mt-1 font-serif text-[28px] font-medium text-ink sm:text-[34px]">
                  Our Partners &amp; Supporters
                </h2>
              </div>
              <Link
                href="/about/partners"
                className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-hairline-strong bg-page px-5 text-[14px] font-medium text-ink hover:bg-raised sm:self-auto"
              >
                <span>All Partners</span>
                <ArrowRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
              </Link>
            </div>
          </FadeIn>
        </div>

        <PartnersMarquee />
      </section>

      {/* 8. Spacious Closing CTA */}
      <CTABand
        title="Collaborate on measurable grassroots impact"
        description={`Connect with ${site.organisation.fullName} for CSR programme partnerships or direct community support across India.`}
        primaryLabel="Partner With Us"
        primaryHref="/partner-with-us"
        secondaryLabel="Donate Now"
        secondaryHref="/donate"
      />
    </>
  );
}
