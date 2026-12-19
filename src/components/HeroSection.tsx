"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, HeartHandshake } from "lucide-react";

const HERO_SLIDES = [
  {
    headline: "Shaping Better Futures",
    subhead:
      "Supporting women, farmers and children to build resilient, self-reliant communities across India.",
    caption: "Women-Led Craft & Rural Livelihoods",
    tag: "CBO & Livelihood",
    href: "/programs/livelihood",
    image: "/images/sdf/rural-women-crafts.webp",
    alt: "Two rural Indian women weaving natural grass fibres in a village",
    width: 945,
    height: 704,
  },
  {
    headline: "Building Stronger Communities",
    subhead:
      "Practical training, modern skills and integrated rural programmes implemented since 2014.",
    caption: "Drone & Farm Mechanisation Orientation",
    tag: "Education & Youth",
    href: "/programs/education",
    image: "/images/sdf/farmer-drone-training.webp",
    alt: "Youth and farmers attending a drone and farm mechanisation training session",
    width: 1152,
    height: 864,
  },
  {
    headline: "Fostering Self-Reliance & Dignity",
    subhead:
      "Putting women farmers and village self-help institutions at the centre of lasting development.",
    caption: "Women Tractor Driving & Mechanisation",
    tag: "Gender & Agriculture",
    href: "/programs/gender",
    image: "/images/sdf/women-tractor-training.webp",
    alt: "Rural women attending tractor driving and farm mechanisation training",
    width: 1100,
    height: 826,
  },
];

export function HeroSection({
  latestUpdates,
}: {
  latestUpdates: { slug: string; title: string; displayDate: string; type: string }[];
}) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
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
      {/* Crisp subtle architectural geometric lines — zero blurry background photo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="1180" cy="260" r="320" stroke="#7fd6c2" strokeWidth="1.2" />
        <circle cx="1180" cy="260" r="460" stroke="#7fd6c2" strokeWidth="1" />
        <circle cx="1180" cy="260" r="600" stroke="#7fd6c2" strokeWidth="0.8" />
        <line x1="0" y1="640" x2="1440" y2="640" stroke="#7fd6c2" strokeWidth="0.8" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Editorial Typography & Actions */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/8 px-4 py-1.5 text-[12.5px] font-medium text-[#b8ebdb]">
              <span>Registered Not-for-Profit Trust · Established 2014</span>
            </div>

            <div className="mt-5 min-h-[116px] sm:min-h-[144px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.headline}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1 className="font-serif text-[36px] font-medium leading-[1.06] tracking-[-0.02em] text-white sm:text-[50px] lg:text-[54px]">
                    {current.headline}
                  </h1>
                  <p className="mt-4 max-w-lg text-[16px] leading-[1.65] text-white/82 sm:text-[18px]">
                    {current.subhead}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/programs"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#7fd6c2] px-6 text-[15px] font-semibold text-[#0c241b] transition-colors duration-150 hover:bg-[#9de6d4] active:scale-[0.98]"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </Link>
              <Link
                href="/donate"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-white/18 active:scale-[0.98]"
              >
                <HeartHandshake className="h-4 w-4 text-[#7fd6c2]" strokeWidth={1.75} />
                <span>Donate &amp; Support</span>
              </Link>
            </div>

            {/* Slide Switcher Dots */}
            <div className="mt-7 flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.headline}
                  type="button"
                  aria-label={`Show slide ${idx + 1}: ${s.headline}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === slideIdx ? "w-8 bg-[#7fd6c2]" : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Tack-Sharp Native-Resolution Photo Card + Updates Bar */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-card p-2.5 shadow-[0_24px_64px_rgba(4,16,12,0.38)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-raised">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.alt}
                    width={current.width}
                    height={current.height}
                    loading="eager"
                    decoding="sync"
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-1.5 pt-3 text-ink">
                <div>
                  <p className="text-[11.5px] font-semibold text-accent">
                    {current.tag}
                  </p>
                  <p className="font-serif text-[17px] font-medium leading-snug text-ink">
                    {current.caption}
                  </p>
                </div>
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-1 rounded-full bg-raised px-3.5 py-1.5 text-[12.5px] font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
                >
                  <span>View</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Horizontal Latest Updates Strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/12 pt-7 sm:grid-cols-2 lg:grid-cols-3">
          {latestUpdates.slice(0, 2).map((item) => (
            <Link
              key={item.slug}
              href={`/news/${item.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-white/6 px-4 py-3.5 transition-colors hover:border-white/25 hover:bg-white/10"
            >
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#7fd6c2]">
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{item.displayDate}</span>
                <span className="text-white/40">·</span>
                <span className="text-white/70">{item.type}</span>
              </div>
              <p className="mt-1.5 line-clamp-1 text-[13.5px] font-medium text-white group-hover:text-[#b8ebdb]">
                {item.title}
              </p>
            </Link>
          ))}

          <Link
            href="/resources"
            className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/6 px-4 py-3.5 text-[13.5px] font-medium text-white transition-colors hover:border-white/25 hover:bg-white/10"
          >
            <span>CSR Reports &amp; Institutional Filings</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[#7fd6c2] transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
