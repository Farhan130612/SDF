"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";

const HERO_SLIDES = [
  {
    headline: "Shaping Better Futures",
    subhead:
      "Supporting women, farmers and children to build resilient, self-reliant communities.",
    image: "/images/who-we-are.jpg",
    alt: "Rural Indian women self-help group members collaborating together",
  },
  {
    headline: "Building Stronger Communities",
    subhead:
      "Integrated programmes across health, education, livelihoods and clean water since 2014.",
    image: "/images/prog-health.jpg",
    alt: "Community health worker outreach in Odisha",
  },
  {
    headline: "Fostering Self-Reliance & Dignity",
    subhead:
      "Creating lasting village institutions led by women and local communities across India.",
    image: "/images/prog-education.jpg",
    alt: "Rural schoolchildren reading inside a green village library",
  },
];

const FLOATING_THUMBS = [
  {
    label: "Health & Nutrition",
    href: "/programs/health",
    src: "/images/prog-health.jpg",
    alt: "ASHA worker support in Odisha",
  },
  {
    label: "Women & CBOs",
    href: "/programs/cbo",
    src: "/images/who-we-are.jpg",
    alt: "Women self-help group meeting",
  },
  {
    label: "Education & Youth",
    href: "/programs/education",
    src: "/images/prog-education.jpg",
    alt: "Village school library",
  },
];

export function HeroSection({
  latestUpdates,
}: {
  latestUpdates: { slug: string; title: string; displayDate: string; type: string }[];
}) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];

  return (
    <section className="relative overflow-hidden bg-[#1b2212] text-white">
      {/* Animated full-bleed background crossfade with subtle Ken Burns drift */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.image}
          initial={{ opacity: 0.35 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={current.image}
            alt={current.alt}
            className="hero-ken-burns h-full w-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#13180d]/70 via-[#13180d]/55 to-[#13180d]/85"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Dynamic Headline + CTA */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[12.5px] font-medium text-white/90 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#d7e89d]" strokeWidth={1.5} />
              <span>Registered Not-for-Profit Trust · Established 2014</span>
            </div>

            <div className="mt-5 min-h-[104px] sm:min-h-[124px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.headline}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1 className="font-serif text-[38px] font-medium leading-[1.06] tracking-[-0.02em] text-[#e5efb9] sm:text-[52px] lg:text-[58px]">
                    {current.headline}
                  </h1>
                  <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-white/90 sm:text-[18px]">
                    {current.subhead}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/programs"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-light px-7 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(78,104,34,0.45)] transition-[background-color,transform] duration-150 hover:bg-accent active:scale-[0.98]"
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

            {/* Slide dots */}
            <div className="mt-7 flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.headline}
                  type="button"
                  aria-label={`Show hero slide ${idx + 1}: ${s.headline}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === slideIdx ? "w-7 bg-[#d7e89d]" : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Frosted Translucent Glass Field Highlights / Updates Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="hero-glass-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#a8df65]" aria-hidden="true" />
                  <span className="text-[13px] font-semibold text-white">
                    Field Updates &amp; Initiatives
                  </span>
                </div>
                <Link
                  href="/news"
                  className="text-[12px] font-medium text-[#d7e89d] hover:underline"
                >
                  All updates
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {latestUpdates.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/news/${item.slug}`}
                    className="group block rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-colors duration-150 hover:border-white/25 hover:bg-white/10"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-medium text-[#d7e89d]">
                      <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{item.displayDate}</span>
                      <span className="text-white/50">·</span>
                      <span className="text-white/75">{item.type}</span>
                    </div>
                    <p className="mt-1.5 text-[14px] font-medium leading-snug text-white group-hover:text-[#e5efb9]">
                      {item.title}
                    </p>
                  </Link>
                ))}

                <Link
                  href="/resources"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-[13px] font-medium text-white/90 transition-colors hover:bg-white/15"
                >
                  <span>CSR Reports &amp; Institutional Filings</span>
                  <ArrowRight className="h-4 w-4 text-[#d7e89d]" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating 3-card interactive photo preview strip (inspired by reference video) */}
        <div className="mt-12 grid grid-cols-3 gap-3 sm:mx-auto sm:max-w-xl sm:gap-5">
          {FLOATING_THUMBS.map((thumb, idx) => (
            <motion.div
              key={thumb.label}
              animate={{ y: idx === 1 ? [0, -6, 0] : [0, 4, 0] }}
              transition={{
                duration: 4.5 + idx * 0.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Link
                href={thumb.href}
                className={`group block overflow-hidden rounded-2xl border-2 bg-[#1b2212] shadow-[0_14px_34px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:-translate-y-1 ${
                  idx === 1
                    ? "scale-[1.06] border-[#d7e89d]"
                    : "border-white/30 opacity-90 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 truncate px-2.5 py-1.5 text-[11px] font-medium text-white sm:text-[12px]">
                    {thumb.label}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Smooth curved bottom SVG transition into warm cream page */}
      <div className="pointer-events-none relative z-10 -mb-px w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-full sm:h-12"
          preserveAspectRatio="none"
        >
          <path
            d="M0 56V28C240 0 480 0 720 28C960 56 1200 56 1440 28V56H0Z"
            fill="#faf8f2"
          />
        </svg>
      </div>
    </section>
  );
}
