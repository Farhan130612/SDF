import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, HeartHandshake, MapPin, ShieldCheck } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ImpactSnapshot } from "@/components/ImpactSnapshot";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { PartnerLogoGrid } from "@/components/PartnerLogoGrid";
import { PillarCard } from "@/components/PillarCard";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { RegionalExplorer } from "@/components/RegionalExplorer";
import { SectionHeading } from "@/components/SectionHeading";
import {
  getImpactData,
  getNewsGalleryData,
  getProgramsData,
  getSiteData,
} from "@/lib/content";

export default function HomePage() {
  const site = getSiteData();
  const { shapingIntro, featuredTabs, featuredProjects, programs } = getProgramsData();
  const { fieldRegions } = getImpactData();
  const { news, gallery } = getNewsGalleryData();

  return (
    <>
      {/* 1. Holistic Multi-Sector Development Hero */}
      <section className="relative overflow-hidden bg-page">
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <FadeIn y={14} className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-3.5 py-1.5 text-[13px] font-medium text-accent shadow-[0_1px_2px_rgba(26,25,22,0.03)]">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
                <span>Registered Indian Trust · Established {site.organisation.foundedYear}</span>
              </div>

              <h1 className="mt-5 font-serif text-[36px] font-medium leading-[1.08] tracking-[-0.022em] text-ink sm:text-[46px] lg:text-[52px]">
                {site.hero.headline}
              </h1>

              <p className="mt-5 max-w-[36rem] text-[16px] leading-[1.68] text-ink-secondary sm:text-[18px]">
                Working across health, education, livelihoods, gender equity, agriculture and clean water to build resilient village institutions across India.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/programs"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-[15px] font-medium text-card shadow-[0_6px_18px_rgba(25,74,54,0.2)] transition-colors duration-150 ease-unslop hover:bg-accent-hover active:scale-[0.98]"
                >
                  <span>{site.hero.primaryAction.label}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  href="/partner-with-us"
                  className="inline-flex h-12 items-center rounded-xl border border-hairline-strong bg-card px-6 text-[15px] font-medium text-ink transition-colors duration-150 ease-unslop hover:bg-raised active:scale-[0.98]"
                >
                  {site.hero.secondaryAction.label}
                </Link>
              </div>
            </FadeIn>

            {/* Multi-sector visual collage (Women SHGs + Community Health + Rural Education) */}
            <FadeIn delay={0.08} y={16} className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3 sm:gap-4">
                <Link
                  href="/programs/cbo"
                  className="group relative col-span-12 aspect-[16/10] overflow-hidden rounded-2xl bg-raised shadow-[0_12px_32px_rgba(26,25,22,0.08)] sm:col-span-7 sm:row-span-2 sm:aspect-auto sm:h-full"
                >
                  <img
                    src={site.whoWeAre.image.src}
                    alt={site.whoWeAre.image.alt}
                    width={1200}
                    height={900}
                    fetchPriority="high"
                    className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101c16]/80 via-[#101c16]/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="text-[11px] font-medium text-white/80">
                      Women &amp; Village Institutions
                    </p>
                    <p className="mt-0.5 font-serif text-[18px] font-medium leading-snug">
                      Community self-help &amp; livelihoods
                    </p>
                  </div>
                </Link>

                <Link
                  href="/programs/health"
                  className="group relative col-span-6 aspect-[4/3] overflow-hidden rounded-2xl bg-raised shadow-[0_8px_24px_rgba(26,25,22,0.06)] sm:col-span-5"
                >
                  <img
                    src="/images/prog-health.jpg"
                    alt="ASHA community health worker outreach in Odisha"
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101c16]/80 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <p className="font-serif text-[15px] font-medium leading-tight">
                      Health Within Reach
                    </p>
                  </div>
                </Link>

                <Link
                  href="/programs/education"
                  className="group relative col-span-6 aspect-[4/3] overflow-hidden rounded-2xl bg-raised shadow-[0_8px_24px_rgba(26,25,22,0.06)] sm:col-span-5"
                >
                  <img
                    src="/images/prog-education.jpg"
                    alt="Rural schoolchildren reading inside a green village school library"
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101c16]/80 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <p className="font-serif text-[15px] font-medium leading-tight">
                      Every Child Can Learn
                    </p>
                  </div>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. Quick Guide Strip (Direct pathways to every part of the site) */}
      <section aria-label="Quick navigation pathways" className="border-y border-hairline bg-card">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <Link
              href="/programs"
              className="group flex items-center justify-between gap-3 py-4 sm:px-4 lg:px-5 transition-colors hover:bg-page"
            >
              <div>
                <p className="text-[14px] font-semibold text-ink group-hover:text-accent">
                  Explore 8 programmes
                </p>
                <p className="text-[12.5px] text-ink-secondary">
                  Health, education, livelihood, WASH &amp; more
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
            </Link>

            <Link
              href="/partner-with-us"
              className="group flex items-center justify-between gap-3 py-4 sm:px-4 lg:px-5 transition-colors hover:bg-page"
            >
              <div>
                <p className="text-[14px] font-semibold text-ink group-hover:text-accent">
                  CSR &amp; partnerships
                </p>
                <p className="text-[12.5px] text-ink-secondary">
                  Plan sector scope &amp; request filings
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
            </Link>

            <Link
              href="/get-involved"
              className="group flex items-center justify-between gap-3 py-4 sm:px-4 lg:px-5 transition-colors hover:bg-page"
            >
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                <div>
                  <p className="text-[14px] font-semibold text-ink group-hover:text-accent">
                    Donate &amp; volunteer
                  </p>
                  <p className="text-[12.5px] text-ink-secondary">
                    Support programmes or join our team
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
            </Link>

            <Link
              href="/resources"
              className="group flex items-center justify-between gap-3 py-4 sm:px-4 lg:px-5 transition-colors hover:bg-page"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                <div>
                  <p className="text-[14px] font-semibold text-ink group-hover:text-accent">
                    Reports &amp; contact
                  </p>
                  <p className="text-[12.5px] text-ink-secondary">
                    Publications, Dwarka office &amp; enquiries
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Who we are + Mission & Vision */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="mb-2 text-[13px] font-semibold text-accent">
                Who we are
              </p>
              <h2 className="font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.015em] text-ink sm:text-[36px]">
                {site.whoWeAre.welcomeHeading}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.72] text-ink-secondary">
                {site.whoWeAre.homeIntro}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-hairline bg-card px-5 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-raised"
                >
                  <span>Meet SDF</span>
                  <ArrowRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/about/approach"
                  className="inline-flex h-11 items-center gap-1.5 px-2 text-[14px] font-medium text-accent hover:text-accent-hover"
                >
                  <span>See how we work</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-hairline bg-card p-2.5 shadow-[0_8px_28px_rgba(26,25,22,0.05)]">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-raised">
                  <img
                    src="/images/rural-centre.jpg"
                    alt="Solar-powered rural community learning centre surrounded by greenery"
                    width={1200}
                    height={750}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="px-3 py-3 text-[13px] text-ink-muted">
                  Building self-reliant village institutions across India since 2014
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-hairline pt-12 md:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="font-serif text-[22px] font-medium text-ink">
                Our Mission
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.7] text-ink-secondary">
                {site.whoWeAre.mission}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-[22px] font-medium text-ink">
                Our Vision
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.7] text-ink-secondary">
                {site.whoWeAre.vision}
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 4. Eight Programme Areas */}
      <section className="border-t border-hairline bg-card py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Eight integrated sectors"
              title="Programme areas"
              description="Every intervention connects local skills, village institutions and essential community services."
              action={{ label: "Discover our work", href: "/programs" }}
            />
          </FadeIn>

          <StaggerGrid className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-4">
            {programs.map((program) => (
              <StaggerItem
                key={program.slug}
                className="w-[78vw] shrink-0 snap-start sm:w-[46vw] md:w-auto"
              >
                <ProgrammeCard program={program} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Shaping Better Futures (interactive category tabs + Quick-View modal) */}
      <section className="border-t border-hairline bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Featured initiatives"
              title="Shaping better futures"
              description={shapingIntro}
            />

            <div className="mt-8">
              <FeaturedProjects tabs={featuredTabs} projects={featuredProjects} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 6. Impact in the field (Deep Forest Open Typographic Band) */}
      <ImpactSnapshot />

      {/* 7. Regional Field Explorer */}
      <section className="border-t border-hairline bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-hairline bg-card p-2 shadow-[0_8px_28px_rgba(26,25,22,0.06)]">
                  <img
                    src="/images/prog-water.jpg"
                    alt="Restored community rainwater harvesting pond and water filtration station"
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                  <p className="px-3 py-3 text-[13px] text-ink-muted">
                    Grassroots delivery across health, water, crafts and rural livelihoods
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <RegionalExplorer regions={fieldRegions} />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 8. Our approach (4 pillars) */}
      <section className="border-t border-hairline bg-card py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Our approach"
              title={site.approach.title}
              description={site.approach.intro}
              action={{ label: "Explore our approach", href: "/about/approach" }}
            />
          </FadeIn>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* 9. Latest news, Gallery & Partners */}
      <section className="border-t border-hairline bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Updates and field records"
              title="Latest news and impact gallery"
              description="Recent training programmes and visual highlights across SDF field operations."
              action={{ label: "View all news", href: "/news" }}
            />

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                {news.map((item) => (
                  <article
                    key={item.slug}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-hairline bg-card p-5 transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-[0_8px_24px_rgba(26,25,22,0.05)] sm:flex-row sm:items-center"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      width={240}
                      height={180}
                      loading="lazy"
                      className="h-36 w-full shrink-0 rounded-xl object-cover sm:h-32 sm:w-36"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3 text-[12px] text-ink-muted">
                        <span className="font-medium text-accent">{item.type}</span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>{item.displayDate}</span>
                        </span>
                        {item.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>{item.location}</span>
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-serif text-[18px] font-medium leading-snug text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[14px] text-ink-secondary">
                        {item.summary}
                      </p>
                      <Link
                        href={`/news/${item.slug}`}
                        className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-hover"
                      >
                        <span>Read update</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-card p-5 lg:col-span-6">
                <div className="flex items-center justify-between gap-4 pb-4">
                  <div>
                    <h3 className="font-serif text-[20px] font-medium text-ink">
                      SDF impact gallery
                    </h3>
                    <p className="text-[13px] text-ink-secondary">
                      Explore photographs across our eight thematic areas
                    </p>
                  </div>
                  <Link
                    href="/about/gallery"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-hover"
                  >
                    <span>Open gallery</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {gallery.slice(0, 4).map((photo) => (
                    <Link
                      key={photo.id}
                      href="/about/gallery"
                      className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-raised"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.04]"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-14">
              <SectionHeading
                eyebrow="Collaboration"
                title="Partners and supporters"
                description="SDF collaborates with corporate CSR foundations, government institutions, development agencies and philanthropists."
                action={{ label: "Our partners", href: "/about/partners" }}
              />
              <div className="mt-8">
                <PartnerLogoGrid />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 10. Closing CTA */}
      <CTABand />
    </>
  );
}
