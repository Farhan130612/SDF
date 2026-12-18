import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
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
      <section className="border-b border-hairline bg-card">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumbs
            items={[
              { label: "Programmes", href: "/programs" },
              { label: program.name },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <FadeIn y={12} className="lg:col-span-7">
              <p className="text-[13px] font-medium text-earth">
                {program.microHeading}
              </p>
              <h1 className="mt-2 font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-[46px]">
                {program.name}
              </h1>
              <p className="mt-4 max-w-2xl text-[16px] leading-[1.7] text-ink-secondary">
                {program.intro}
              </p>

              <blockquote className="mt-6 rounded-2xl border-l-3 border-accent bg-page px-5 py-4 text-[15px] font-medium leading-relaxed text-ink">
                {program.sdfSays}
              </blockquote>
            </FadeIn>

            <FadeIn delay={0.08} y={12} className="lg:col-span-5">
              <div className="rounded-2xl border border-hairline bg-page p-2.5 shadow-[0_8px_28px_rgba(26,25,22,0.06)]">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-raised">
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

      {program.keyFigures.length > 0 && (
        <section className="border-b border-hairline bg-page">
          <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {program.keyFigures.map((fig) => (
                <div
                  key={fig.label}
                  className="flex flex-col justify-between rounded-2xl border border-hairline bg-card p-5"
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

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[13px] font-medium text-accent">
              Field initiatives
            </p>
            <h2 className="mt-1 font-serif text-[28px] font-medium text-ink">
              Projects under {program.name}
            </h2>
          </div>
          <span className="text-[13px] text-ink-muted tabular-nums">
            {program.projects.length} listed initiatives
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
      </section>

      <section className="border-t border-hairline bg-card">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-[24px] font-medium text-ink">
              Related programmes
            </h2>
            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent hover:text-accent-hover"
            >
              <span>View all 8 programmes</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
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
                    <span className="text-[12px] font-medium text-earth">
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
                <span className="px-4 pb-3 inline-flex items-center gap-1 text-[13px] font-medium text-accent">
                  <span>Open programme</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={`Partner on ${program.name} initiatives`}
        description="Connect with Sustainable Development Foundation to explore CSR implementation, institutional grants or regional project collaborations."
      />
    </>
  );
}
