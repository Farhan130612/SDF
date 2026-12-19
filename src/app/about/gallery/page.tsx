import type { Metadata } from "next";
import { CTABand } from "@/components/CTABand";
import { GalleryClient } from "@/components/GalleryClient";
import { PageHeader } from "@/components/PageHeader";
import { getNewsGalleryData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Gallery",
  description:
    "SDF Impact Gallery showcasing community training, rural livelihoods, school initiatives and water conservation across programmes.",
};

export default function GalleryPage() {
  const { gallery } = getNewsGalleryData();

  return (
    <>
      <PageHeader
        eyebrow="SDF Impact Gallery"
        title="Our gallery"
        description="Visual records across SDF's field programmes. Filter by programme area and select any frame to inspect details."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Our gallery" },
        ]}
        image={{
          src: "/images/sdf/women-artisan-stall.webp",
          alt: "Rural women artisans crafting terracotta pottery and applique textiles",
        }}
      />

      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <GalleryClient items={gallery} />

        {/* TODO: Embed client-supplied MP4 or privacy-enhanced YouTube field videos once supplied */}
        <div className="mt-12 rounded-2xl border border-hairline bg-card p-6 sm:p-8">
          <p className="text-[13px] font-medium text-accent">Field video archive</p>
          <h2 className="mt-1.5 font-serif text-[22px] font-medium text-ink">
            Additional event photography and field videos
          </h2>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink-secondary">
            Additional programme photographs and consented field video documentation will be added here as archival media files are supplied by SDF field teams.
          </p>
        </div>
      </section>

      <CTABand />
    </>
  );
}
