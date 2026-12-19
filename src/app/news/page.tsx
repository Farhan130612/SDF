import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { getNewsGalleryData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Latest News",
  description:
    "Latest updates, training milestones and field reports from the Sustainable Development Foundation (SDF).",
};

export default function NewsPage() {
  const { news } = getNewsGalleryData();

  return (
    <>
      <PageHeader
        eyebrow="Updates and field milestones"
        title="Latest news"
        description="Published updates and training reports from Sustainable Development Foundation programmes."
        breadcrumbs={[{ label: "Latest news" }]}
        image={{
          src: "/images/sdf/organic-farming.webp",
          alt: "Women farmers examining crops during agricultural field training",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {news.map((item) => (
            <StaggerItem key={item.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-card p-2 shadow-[0_1px_2px_rgba(26,25,22,0.04)] transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-[0_10px_28px_rgba(26,25,22,0.07)]">
                <div className="aspect-[16/9] overflow-hidden rounded-xl bg-raised">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-[12px] text-ink-muted">
                      <span className="font-medium text-accent">{item.type}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{item.displayDate}</span>
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>{item.location}</span>
                        </span>
                      )}
                    </div>
                    <h2 className="mt-3 font-serif text-[22px] font-medium leading-snug text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.65] text-ink-secondary">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-hairline pt-4">
                    <Link
                      href={`/news/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-hover"
                    >
                      <span>Read full update</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      <CTABand />
    </>
  );
}
