import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { FadeIn } from "./MotionPrimitives";

export function PageHeader({
  title,
  description,
  eyebrow,
  breadcrumbs,
  image,
}: {
  title: string;
  description: string;
  eyebrow?: string;
  breadcrumbs?: BreadcrumbItem[];
  image?: { src: string; alt: string };
}) {
  return (
    <section className="border-b border-hairline bg-card">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}

        <div
          className={`grid grid-cols-1 items-center gap-8 ${
            image ? "lg:grid-cols-12 lg:gap-12" : ""
          }`}
        >
          <FadeIn y={10} className={image ? "lg:col-span-7" : "max-w-3xl"}>
            {eyebrow && (
              <p className="mb-3 text-[13px] font-medium text-accent">
                {eyebrow}
              </p>
            )}
            <h1 className="font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-[44px]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-[1.65] text-ink-secondary sm:text-[18px]">
              {description}
            </p>
          </FadeIn>

          {image && (
            <FadeIn delay={0.08} y={12} className="lg:col-span-5">
              <div className="rounded-2xl border border-hairline bg-page p-2 shadow-[0_4px_16px_rgba(26,25,22,0.04)]">
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-raised">
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={1200}
                    height={750}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}
