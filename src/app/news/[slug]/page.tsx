import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTABand } from "@/components/CTABand";
import { getNewsGalleryData } from "@/lib/content";

export function generateStaticParams() {
  const { news } = getNewsGalleryData();
  return news.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { news } = getNewsGalleryData();
  const article = news.find((n) => n.slug === slug);
  if (!article) return { title: "News not found" };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { news } = getNewsGalleryData();
  const article = news.find((n) => n.slug === slug);

  if (!article) notFound();

  return (
    <>
      <article className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Latest news", href: "/news" },
            { label: article.title },
          ]}
        />

        <div className="mt-4 flex flex-wrap items-center gap-4 text-[13px] text-ink-muted">
          <span className="text-accent">{article.type}</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{article.displayDate}</span>
          </span>
          {article.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{article.location}</span>
            </span>
          )}
        </div>

        <h1 className="mt-3 font-serif text-[32px] font-normal leading-[1.15] tracking-[-0.02em] text-ink sm:text-[40px]">
          {article.title}
        </h1>

        <div className="mt-8 overflow-hidden rounded-2xl border border-hairline bg-card p-2">
          <div className="aspect-[16/9] overflow-hidden rounded-lg bg-raised">
            <img
              src={article.image}
              alt={article.title}
              width={1200}
              height={675}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {article.body.map((paragraph, idx) => (
            <p key={idx} className="text-[16px] leading-[1.7] text-ink-secondary">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-10 border-t border-hairline pt-6">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-accent hover:text-accent-hover"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Back to all news</span>
          </Link>
        </div>
      </article>

      <CTABand />
    </>
  );
}
