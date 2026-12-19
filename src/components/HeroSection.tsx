"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

const HERO_SLIDES = [
  {
    headline: "Shaping Better Futures",
    subhead:
      "Supporting women, farmers and children to build resilient, self-reliant communities across India.",
    image: "/images/sdf/rural-women-crafts.webp",
    alt: "Rural Indian women crafting sustainable handloom and grass-weave goods",
  },
  {
    headline: "Building Stronger Communities",
    subhead:
      "Integrated programmes across health, education, clean water and rural livelihoods since 2014.",
    image: "/images/sdf/school-handwashing.webp",
    alt: "Smiling rural schoolchildren at a clean school handwashing station",
  },
  {
    headline: "Fostering Self-Reliance & Dignity",
    subhead:
      "Practical training, village institutions and climate-resilient agriculture led by communities.",
    image: "/images/sdf/millets-climate-crops.webp",
    alt: "Healthy golden millet crops flourishing under a clear morning sky",
  },
];

const FLOATING_THUMBS = [
  {
    label: "School WASH & Education",
    href: "/programs/education",
    src: "/images/sdf/school-handwashing.webp",
    alt: "Rural schoolchildren at handwashing station",
  },
  {
    label: "Women & Artisans",
    href: "/programs/livelihood",
    src: "/images/sdf/women-artisan-stall.webp",
    alt: "Women self-help group craft exhibition stall",
  },
  {
    label: "Hirakud Fisheries",
    href: "/programs/agriculture",
    src: "/images/sdf/hirakud-fish-farming.webp",
    alt: "Cage fish farming in Hirakud, Odisha",
  },
];

export function HeroSection({
  latestUpdates,
}: {
  latestUpdates: { slug: string; title: string; displayDate: string; type: string }[];
}) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    // Preload all hero slides immediately so transitions never flicker
    HERO_SLIDES.forEach((s) => {
      const img = new window.Image();
      img.src = s.image;
    });

    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];

  return (
    <section className="relative overflow-hidden bg-accent-dark text-white">
      {/* Full-bleed crossfade background with smooth subtle Ken Burns motion */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.image}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={current.image}
            alt={current.alt}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="hero-ken-burns h-full w-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric pine-tinted gradient overlay for crisp readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0b1f18]/78 via-[#0b1f18]/58 to-[#0b1f18]/86"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-18 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Badge (star removed), Rotating Headlines & CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[12.5px] font-medium text-white/95 backdrop-blur-md">
              <span>Registered Not-for-Profit Trust · Established 2014</span>
            </div>

            <div className="mt-5 min-h-[112px] sm:min-h-[136px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.headline}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1 className="font-serif text-[36px] font-medium leading-[1.06] tracking-[-0.02em] text-[#e7f4ec] sm:text-[52px] lg:text-[58px]">
                    {current.headline}
                  </h1>
                  <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-white/88 sm:text-[18px]">
                    {current.subhead}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/programs"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-light px-7 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(29,93,66,0.45)] transition-[background-color,transform] duration-150 hover:bg-accent active:scale-[0.98]"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                href="/partner-with-us"
                className="inline-flex h-12 items-center rounded-full border border-white/30 bg-white/10 px-6 text-[15px] font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/20"
              >
                Partner With Us
              </Link>
            </div>

            <div className="mt-7 flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.headline}
                  type="button"
                  aria-label={`Show slide ${idx + 1}: ${s.headline}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === slideIdx ? "w-8 bg-[#8fd8ba]" : "w-2 bg-white/40 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Frosted Glass Field Updates Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="hero-glass-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#6ee7b7]" aria-hidden="true" />
                  <span className="text-[13px] font-semibold text-white">
                    Field Updates &amp; Initiatives
                  </span>
                </div>
                <Link
                  href="/news"
                  className="text-[12px] font-medium text-[#9de6cc] hover:underline"
                >
                  All updates
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {latestUpdates.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/news/${item.slug}`}
                    className="group block rounded-2xl border border-white/10 bg-white/6 p-3.5 transition-colors duration-150 hover:border-white/25 hover:bg-white/12"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-medium text-[#9de6cc]">
                      <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{item.displayDate}</span>
                      <span className="text-white/45">·</span>
                      <span className="text-white/75">{item.type}</span>
                    </div>
                    <p className="mt-1.5 text-[14px] font-medium leading-snug text-white group-hover:text-[#e7f4ec]">
                      {item.title}
                    </p>
                  </Link>
                ))}

                <Link
                  href="/resources"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-[13px] font-medium text-white/90 transition-colors hover:bg-white/14"
                >
                  <span>CSR Reports &amp; Institutional Filings</span>
                  <ArrowRight className="h-4 w-4 text-[#9de6cc]" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating 3-photo strip (eagerly loaded WebP, smooth gentle float) */}
        <div className="mt-10 grid grid-cols-3 gap-2.5 sm:mx-auto sm:mt-12 sm:max-w-xl sm:gap-5">
          {FLOATING_THUMBS.map((thumb, idx) => (
            <motion.div
              key={thumb.label}
              animate={{ y: idx === 1 ? [0, -5, 0] : [0, 4, 0] }}
              transition={{
                duration: 4.6 + idx * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Link
                href={thumb.href}
                className={`group block overflow-hidden rounded-2xl border-2 bg-accent-dark shadow-[0_14px_34px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:-translate-y-1 ${
                  idx === 1
                    ? "scale-[1.05] border-[#8fd8ba]"
                    : "border-white/30 opacity-95 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 truncate px-2 py-1.5 text-[10.5px] font-medium text-white sm:px-2.5 sm:text-[12px]">
                    {thumb.label}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Smooth curved bottom SVG transition */}
      <div className="pointer-events-none relative z-10 -mb-px w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-full sm:h-12"
          preserveAspectRatio="none"
        >
          <path
            d="M0 56V28C240 0 480 0 720 28C960 56 1200 56 1440 28V56H0Z"
            fill="#f7f8f6"
          />
        </svg>
      </div>
    </section>
  );
}
