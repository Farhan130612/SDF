"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProgramArea } from "@/lib/content";
import { DetailDrawer, type DrawerPayload } from "./DetailDrawer";

export function HorizontalProgramsTrack({ programs }: { programs: ProgramArea[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(2400);
  const [drawerItem, setDrawerItem] = useState<DrawerPayload | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      setMaxShift(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [programs.length]);

  // Translate cards horizontally on desktop scroll so final card stops flush inside viewport
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);

  function openProgramDrawer(prog: ProgramArea) {
    setDrawerItem({
      eyebrow: prog.microHeading,
      title: prog.name,
      statValue: `${prog.projects.length}`,
      statLabel: "Active initiatives",
      image: prog.image.src,
      imageAlt: prog.image.alt,
      description: prog.intro,
      highlights: prog.projects.slice(0, 4).map((p) => p.title),
      primaryHref: `/programs/${prog.slug}`,
      primaryLabel: `Open Full ${prog.shortTitle} Page`,
    });
  }

  return (
    <>
      {/* Desktop: Scroll-driven horizontal sticky gallery (Runwal Signature style) */}
      <section
        ref={containerRef}
        aria-label="Signature Programmes gallery"
        className="relative hidden bg-[#f7f8f6] lg:block lg:h-[260vh]"
      >
        <div className="sticky top-[71px] flex h-[calc(100svh-71px)] flex-col justify-center overflow-hidden">
          <div className="mx-auto mb-8 flex w-full max-w-[1280px] items-end justify-between px-8">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
                Eight Thematic Areas
              </p>
              <h2 className="mt-1 font-serif text-[40px] font-medium leading-none text-ink">
                Programs, <em className="font-normal italic text-accent">not</em> just projects
              </h2>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-accent hover:text-accent-hover"
            >
              <span>View all 79 initiatives</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max gap-6 pl-[max(2rem,calc((100vw-1280px)/2+2rem))] pr-[max(2rem,calc((100vw-1280px)/2+2rem))] will-change-transform"
          >
            {programs.map((prog) => (
              <button
                key={prog.slug}
                type="button"
                onClick={() => openProgramDrawer(prog)}
                className="group flex w-[410px] shrink-0 flex-col overflow-hidden rounded-3xl border border-hairline bg-card p-2.5 text-left shadow-[0_10px_30px_rgba(17,24,21,0.06)] transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-[0_16px_42px_rgba(17,24,21,0.1)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-raised">
                  <img
                    src={prog.image.src}
                    alt={prog.image.alt}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-unslop group-hover:scale-[1.04]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-earth">
                      {prog.index} · {prog.microHeading}
                    </p>
                    <h3 className="mt-1 font-serif text-[26px] font-medium text-ink group-hover:text-accent">
                      {prog.name}
                    </h3>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 text-[12.5px] text-ink-muted">
                    <span>{prog.projects.length} initiatives</span>
                    <span className="font-semibold text-accent">Click to inspect</span>
                  </div>
                </div>
              </button>
            ))}

            <Link
              href="/programs"
              className="flex w-[320px] shrink-0 flex-col items-center justify-center rounded-3xl bg-accent-dark p-8 text-center text-white transition-colors hover:bg-accent"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7fd6c2]">
                Full Catalogue
              </p>
              <p className="mt-2 font-serif text-[34px] font-medium leading-tight">
                View all 8 sectors
              </p>
              <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-[#7fd6c2] px-6 text-[14px] font-semibold text-[#0c241b]">
                <span>Open Hub</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mobile / Tablet: Native smooth touch-swipe horizontal carousel */}
      <section aria-label="Programmes showcase" className="bg-[#f7f8f6] py-14 lg:hidden">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-accent">
                Eight Sectors
              </p>
              <h2 className="mt-1 font-serif text-[28px] font-medium text-ink">
                Our Programs
              </h2>
            </div>
            <Link href="/programs" className="text-[13px] font-semibold text-accent">
              View all →
            </Link>
          </div>

          <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {programs.map((prog) => (
              <button
                key={prog.slug}
                type="button"
                onClick={() => openProgramDrawer(prog)}
                className="flex w-[80vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-hairline bg-card p-2 text-left shadow-[0_4px_16px_rgba(17,24,21,0.05)] sm:w-[340px]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-raised">
                  <img
                    src={prog.image.src}
                    alt={prog.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-semibold text-earth">{prog.microHeading}</p>
                  <h3 className="mt-1 font-serif text-[21px] font-medium text-ink">
                    {prog.name}
                  </h3>
                  <p className="mt-2 text-[12px] font-semibold text-accent">
                    Tap for brief →
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <DetailDrawer item={drawerItem} onClose={() => setDrawerItem(null)} />
    </>
  );
}
