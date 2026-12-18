"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProgramArea } from "@/lib/content";

export function ProgramsCarousel({ programs }: { programs: ProgramArea[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollByAmount(dir: -1 | 1) {
    if (!scrollerRef.current) return;
    const width = scrollerRef.current.clientWidth;
    scrollerRef.current.scrollBy({
      left: dir * Math.max(300, width * 0.72),
      behavior: "smooth",
    });
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-semibold text-accent">
            Eight Thematic Areas
          </p>
          <h2 className="mt-1 font-serif text-[30px] font-medium leading-[1.15] text-ink sm:text-[38px]">
            Our Programs
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll programmes left"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-hairline-strong bg-card text-ink transition-colors hover:bg-accent hover:text-white sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll programmes right"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-hairline-strong bg-card text-ink transition-colors hover:bg-accent hover:text-white sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
      >
        {programs.map((prog) => (
          <article
            key={prog.slug}
            className="group flex w-[80vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-hairline bg-card p-2.5 shadow-[0_6px_22px_rgba(28,32,24,0.05)] transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-[0_12px_32px_rgba(28,32,24,0.09)] sm:w-[340px]"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-raised">
                <img
                  src={prog.image.src}
                  alt={prog.image.alt}
                  width={800}
                  height={500}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.05]"
                />
              </div>

              <div className="p-4 pb-2">
                <p className="text-[12px] font-semibold text-earth">
                  {prog.microHeading}
                </p>
                <h3 className="mt-1 font-serif text-[22px] font-medium leading-snug text-ink">
                  {prog.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-ink-secondary">
                  {prog.purpose}
                </p>
              </div>
            </div>

            <div className="p-4 pt-3">
              <Link
                href={`/programs/${prog.slug}`}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-[13.5px] font-semibold text-white transition-colors duration-150 hover:bg-accent-hover"
              >
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/programs"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-hairline-strong bg-card px-7 text-[14px] font-semibold text-ink transition-colors duration-150 hover:bg-accent hover:text-white"
        >
          <span>View All Programs</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
