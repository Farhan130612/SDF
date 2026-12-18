import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, HeartHandshake } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTABand } from "@/components/CTABand";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { ProjectCard } from "@/components/ProjectCard";
import { getProgramBySlug, getProgramsData } from "@/lib/content";

export function generateStaticParams() {
  const { programs } = getProgramsData();
  return programs.map((prog) => ({ slug: prog.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return { title: "Programme not found" };
  return {
    title: `${program.name} Programme`,
    description: program.purpose,
  };
}

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) notFound();

  const { programs } = getProgramsData();
  const relatedPrograms = programs
    .filter((p) => p.slug !== program.slug)
    .slice(0, 3);

  return (
    <>
      {/* Olive-Green Programme Header (inspired by reference detail page) */}
      <section className="bg-accent text-white">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="text-white/80 [&_a]:text-white/80 [&_a:hover]:text-white [&_span]:text-white [&_svg]:text-white/60">
            <Breadcrumbs
              items={[
                { label: "Programs", href: "/programs" },
                { label: program.name },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <FadeIn y={12} className="lg:col-span-7">
              <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[12px] font-semibold text-[#e5efb9]">
                {program.microHeading}
              </span>
              <h1 className="mt-4 font-serif text-[36px] font-medium leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px]">
                {program.name}
              </h1>
              <p className="mt-4 max-w-2xl text-[16px] leading-[1.68] text-white/90 sm:text-[18px]">
                {program.purpose}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/partner-with-us"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-semibold text-accent transition-colors hover:bg-page"
                >
                  <HeartHandshake className="h-4 w-4" strokeWidth={1.75} />
                  <span>Support This Program</span>
                </Link>
                <Link
                  href="/programs"
                  className="inline-flex h-11 items-center rounded-full border border-white/30 bg-white/10 px-5 text-[14px] font-medium text-white hover:bg-white/20"
                >
                  All Programs
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.08} y={12} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-2 shadow-[0_18px_44px_rgba(0,0,0,0.25)]">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src={program.image.src}
                    alt={program.image.alt}
                    width={program.image.width}
                    height={program.image.height}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Impact Summary Figures */}
      {program.keyFigures.length > 0 && (
        <section className="border-b border-hairline bg-card">
          <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
            <h2 className="mb-5 font-serif text-[22px] font-medium text-ink">
              Impact Summary
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {program.keyFigures.map((fig) => (
                <div
                  key={fig.label}
                  className="flex flex-col justify-between rounded-2xl border border-hairline bg-page p-5"
                >
                  <p className="font-serif text-[32px] font-medium leading-none text-accent tabular-nums">
                    {fig.value}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-snug text-ink-secondary">
                    {fig.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About the Program + Program Goal Quote */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[26px] font-medium text-ink">
              About the Program
            </h2>
            <p className="mt-4 text-[16px] leading-[1.75] text-ink-secondary">
              {program.intro}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-accent/20 bg-accent-tint/60 p-6 sm:p-8">
              <p className="text-[12px] font-semibold tracking-wide text-accent">
                PROGRAM GOAL
              </p>
              <blockquote className="mt-3 font-serif text-[20px] font-medium leading-relaxed text-ink">
                &ldquo;{program.sdfSays}&rdquo;
              </blockquote>
              <div className="mt-5 flex items-center gap-2 text-[13px] font-medium text-accent">
                <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                <span>Community-led &amp; sustainable implementation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Initiatives Checklist & Detail Cards */}
      <section className="border-t border-hairline bg-page py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13px] font-semibold text-accent">
                Key Initiatives
              </p>
              <h2 className="mt-1 font-serif text-[28px] font-medium text-ink">
                Projects under {program.name}
              </h2>
            </div>
            <span className="text-[13px] font-medium text-ink-muted tabular-nums">
              {program.projects.length} active initiatives
            </span>
          </div>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {program.projects.map((project, idx) => (
              <StaggerItem key={project.title}>
                <ProjectCard
                  project={project}
                  index={idx}
                  programName={program.name}
                  programSlug={program.slug}
                  programImage={program.image.src}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Related Programs */}
      <section className="border-t border-hairline bg-card py-14 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-[24px] font-medium text-ink">
              Related Programs
            </h2>
            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent hover:text-accent-hover"
            >
              <span>View all 8 programs</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedPrograms.map((rel) => (
              <Link
                key={rel.slug}
                href={`/programs/${rel.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-page p-2 transition-[border-color,box-shadow] duration-150 hover:border-accent/40 hover:bg-card"
              >
                <div>
                  <img
                    src={rel.image.src}
                    alt={rel.image.alt}
                    width={800}
                    height={500}
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                  <div className="p-4">
                    <span className="text-[12px] font-semibold text-earth">
                      {rel.microHeading}
                    </span>
                    <h3 className="mt-1 font-serif text-[19px] font-medium text-ink group-hover:text-accent">
                      {rel.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-secondary">
                      {rel.purpose}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-4 pb-3 text-[13px] font-semibold text-accent">
                  <span>Open program</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={`Collaborate on ${program.name} initiatives`}
        description="Connect with Sustainable Development Foundation to explore CSR implementation, institutional grants or regional project collaborations."
      />
    </>
  );
}
