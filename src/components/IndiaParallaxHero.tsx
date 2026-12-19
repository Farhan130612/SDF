"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, HeartHandshake } from "lucide-react";
import { DetailDrawer, type DrawerPayload } from "./DetailDrawer";

type Chapter = {
  id: string;
  label: string;
  shortLabel: string;
  index: string;
  eyebrow: string;
  title: string;
  tagline: string;
  stateChips: string[];
  diorama: string;
  dioramaAlt: string;
  width: number;
  height: number;
  thumb: string;
  thumbAlt: string;
  statValue: string;
  statLabel: string;
  drawer: DrawerPayload;
};

const CHAPTERS: Chapter[] = [
  {
    id: "india",
    label: "All India",
    shortLabel: "India",
    index: "01",
    eyebrow: "Sustainable Development Foundation · Est. 2014",
    title: "Shaping better futures.",
    tagline:
      "Community-led agriculture, clean water, solar energy, education, healthcare and livelihoods across India.",
    stateChips: ["North", "East & NE", "West & Central"],
    diorama: "/images/dioramas/india-sdf-living.webp",
    dioramaAlt:
      "3D isometric map of India representing Sustainable Development Foundation with farms, tractor, spray drone, school, stepwell pond, solar panels, fish cages and health clinic",
    width: 1680,
    height: 1301,
    thumb: "/images/sdf/climate-event-session.webp",
    thumbAlt: "Farmers at SDF Integrated Climate Adaptation workshop",
    statValue: "15+ States",
    statLabel: "36 districts · 2M+ lives reached",
    drawer: {
      eyebrow: "National Footprint",
      title: "Sustainable Development Foundation (SDF)",
      location: "Headquartered in Dwarka, New Delhi",
      statValue: "2M+",
      statLabel: "Lives impacted across communities",
      image: "/images/sdf/climate-event-session.webp",
      description:
        "Established in 2014 by professional social workers and registered under the Indian Trust Registration Act 1882, SDF builds resilient village institutions across health, education, agriculture, livelihoods, gender and clean water.",
      highlights: [
        "35,000+ farmers trained (60% women farmers)",
        "600+ community water resources restored",
        "200 producer organisations functionalised",
      ],
      primaryHref: "/about",
      primaryLabel: "Read Our Story",
    },
  },
  {
    id: "north",
    label: "North India",
    shortLabel: "North",
    index: "02",
    eyebrow: "North Region · 7 States & UTs",
    title: "Skills, farms & resilience.",
    tagline:
      "Farmer mechanisation, youth skilling, nutrition kitchens and solar hill villages across Northern India.",
    stateChips: ["J&K", "HP", "Punjab", "Uttarakhand", "Haryana", "Delhi", "UP"],
    diorama: "/images/dioramas/north-india.webp",
    dioramaAlt:
      "3D miniature diorama of golden mustard and wheat fields, tractor, agricultural spray drone and village training courtyard across Northern India",
    width: 1680,
    height: 972,
    thumb: "/images/sdf/women-tractor-training.webp",
    thumbAlt: "Rural women attending tractor driving and farm mechanisation training",
    statValue: "400k+ Lives",
    statLabel: "J&K (3 dist.), Haryana (4), UP (4) & Delhi HQ",
    drawer: {
      eyebrow: "North India Region",
      title: "J&K, Haryana, UP, Delhi, Uttarakhand, Punjab & HP",
      location: "7 Northern States & Union Territories",
      statValue: "1,600",
      statLabel: "ITI students trained on farm machinery",
      image: "/images/sdf/farmer-drone-training.webp",
      description:
        "SDF's strongest northern cluster spans Jammu & Kashmir (3 districts), Haryana (4 districts including Gurgaon & Mewat/Nuh), Uttar Pradesh (4 districts including Mirzapur & Bulandshahr), Delhi HQ (Dwarka), Uttarakhand (Uttarkashi solar & crafts), Punjab and Himachal Pradesh.",
      highlights: [
        "Jammu & Kashmir: 3 districts, 1 block, 1 village operated",
        "Haryana: 4 districts, 2 major & 2 completed projects",
        "Uttar Pradesh: 4 districts, 2 major & 2 completed projects",
        "Delhi: Nutritional Week reaching 1,250+ mothers and children",
      ],
      primaryHref: "/programs/gender",
      primaryLabel: "Explore Northern Programmes",
    },
  },
  {
    id: "east",
    label: "East & NE",
    shortLabel: "East",
    index: "03",
    eyebrow: "East & Northeast · 5 States",
    title: "Livelihoods & healthcare.",
    tagline:
      "Hirakud cage fisheries, 907 ASHA e-scooters, craft clusters and rural institutions.",
    stateChips: ["Odisha", "Bihar", "Jharkhand", "West Bengal", "Assam"],
    diorama: "/images/dioramas/odisha.webp",
    dioramaAlt:
      "3D miniature diorama of Hirakud floating fish cages, rural clinic with teal electric scooter, and terracotta craft courtyard in Eastern India",
    width: 1680,
    height: 1258,
    thumb: "/images/sdf/hirakud-fish-farming.webp",
    thumbAlt: "Circular cage fish farming rings in Hirakud, Odisha",
    statValue: "10 Districts",
    statLabel: "Odisha (4), Bihar (2), Jharkhand (2), WB (2) & Assam",
    drawer: {
      eyebrow: "East & Northeast Region",
      title: "Odisha, Bihar, Jharkhand, West Bengal & Assam",
      location: "5 Eastern & Northeastern States",
      statValue: "907",
      statLabel: "ASHA workers equipped with e-scooters in Odisha",
      image: "/images/sdf/hirakud-fish-farming.webp",
      description:
        "Across Eastern and Northeastern India, SDF pairs modern livelihoods with last-mile healthcare: Hirakud cage fisheries and artisan collectives in Odisha, plus major community development projects across Bihar, Jharkhand, West Bengal and Assam.",
      highlights: [
        "Odisha: 4 districts, 3 major & 3 completed projects (1,000+ fisher families)",
        "Bihar & Jharkhand: 2 districts and 2 major projects each",
        "West Bengal: 2 districts, 1 major project; Assam: 1 major project",
      ],
      primaryHref: "/programs/agriculture",
      primaryLabel: "Explore Agriculture",
    },
  },
  {
    id: "west-central",
    label: "West & Central",
    shortLabel: "West",
    index: "04",
    eyebrow: "West & Central · 5 States",
    title: "Future farming.",
    tagline:
      "Modern women's farm school in Goa, 8 major projects in Maharashtra, and solar rural hubs.",
    stateChips: ["Maharashtra", "MP", "Rajasthan", "Gujarat", "Goa"],
    diorama: "/images/dioramas/goa-uttarakhand.webp",
    dioramaAlt:
      "3D miniature diorama of a glass polyhouse, drip-irrigated millet terraces, solar panel arrays and rural cottages",
    width: 1680,
    height: 1048,
    thumb: "/images/sdf/millets-climate-crops.webp",
    thumbAlt: "Golden climate-smart millet crops in morning light",
    statValue: "600 / yr",
    statLabel: "Maharashtra (5 dist. · 8 projects), MP (4) & Goa",
    drawer: {
      eyebrow: "West & Central Region",
      title: "Maharashtra, MP, Rajasthan, Gujarat & Goa",
      location: "5 Western & Central States",
      statValue: "8 Major",
      statLabel: "Projects in Maharashtra + 10-acre Goa school",
      image: "/images/sdf/organic-farming.webp",
      description:
        "From Maharashtra (5 districts, 8 major projects) and Madhya Pradesh (4 districts, 3 major projects) to Rajasthan, Gujarat and Goa's 10-acre Farm to Future school training 600 women farmers annually, SDF scales climate-smart agriculture and community institutions.",
      highlights: [
        "Maharashtra: 5 districts, 1 block, 1 village, 8 major projects",
        "Madhya Pradesh: 4 districts, 3 major & 3 completed projects",
        "Goa: 10-acre modern farm school training 600 women farmers annually",
        "Rajasthan & Gujarat: 1 major completed project each",
      ],
      primaryHref: "/programs/environment",
      primaryLabel: "Explore Environment",
    },
  },
];

export function IndiaParallaxHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [drawerItem, setDrawerItem] = useState<DrawerPayload | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // Smooth damped spring for large-scale full-screen scroll transitions
  const p = useSpring(scrollYProgress, {
    stiffness: 54,
    damping: 22,
    mass: 0.45,
    restDelta: 0.0008,
  });

  const s0Opacity = useTransform(p, [0, 0.16, 0.3], [1, 1, 0]);
  const s0Scale = useTransform(p, [0, 0.3], [0.98, 1.15]);
  const s0Y = useTransform(p, [0, 0.3], [0, -12]);

  const s1Opacity = useTransform(p, [0.18, 0.31, 0.44, 0.57], [0, 1, 1, 0]);
  const s1Scale = useTransform(p, [0.18, 0.57], [0.94, 1.14]);
  const s1Y = useTransform(p, [0.18, 0.57], [14, -10]);

  const s2Opacity = useTransform(p, [0.45, 0.58, 0.71, 0.84], [0, 1, 1, 0]);
  const s2Scale = useTransform(p, [0.45, 0.84], [0.94, 1.14]);
  const s2Y = useTransform(p, [0.45, 0.84], [14, -10]);

  const s3Opacity = useTransform(p, [0.72, 0.85, 1], [0, 1, 1]);
  const s3Scale = useTransform(p, [0.72, 1], [0.94, 1.12]);
  const s3Y = useTransform(p, [0.72, 1], [14, -8]);

  const progressFill = useTransform(p, [0, 1], [0.25, 1]);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      if (v < 0.24) setChapterIdx(0);
      else if (v < 0.5) setChapterIdx(1);
      else if (v < 0.76) setChapterIdx(2);
      else setChapterIdx(3);
    });
    return () => unsub();
  }, [scrollYProgress]);

  function jumpToChapter(idx: number) {
    const stage = stageRef.current;
    if (!stage) return;
    const targetFrac = [0.02, 0.37, 0.64, 0.92][idx] ?? 0;
    const scrollable = stage.offsetHeight - window.innerHeight;
    const top = stage.offsetTop + Math.max(0, scrollable * targetFrac);
    window.scrollTo({ top, behavior: "smooth" });
  }

  const current = CHAPTERS[chapterIdx];

  const scenes = [
    { ch: CHAPTERS[0], opacity: s0Opacity, scale: s0Scale, y: s0Y },
    { ch: CHAPTERS[1], opacity: s1Opacity, scale: s1Scale, y: s1Y },
    { ch: CHAPTERS[2], opacity: s2Opacity, scale: s2Scale, y: s2Y },
    { ch: CHAPTERS[3], opacity: s3Opacity, scale: s3Scale, y: s3Y },
  ];

  return (
    <>
      <section
        ref={stageRef}
        data-parallax-hero
        aria-label="Interactive full-screen 3D journey across SDF regions in India"
        className="relative h-[420vh] w-full bg-[#f5f7f6]"
      >
        <div className="sticky top-0 flex h-[100svh] min-h-[580px] w-full flex-col justify-center overflow-hidden bg-[#f5f7f6] lg:justify-between">
          {/* Desktop full-screen right-centered 3D model stage */}
          <div className="pointer-events-none absolute inset-0 hidden items-center justify-end lg:flex">
            {scenes.map(({ ch, opacity, scale, y }) => (
              <motion.div
                key={ch.id}
                style={{ opacity, scale, y }}
                className="absolute inset-0 flex items-center justify-end pr-[3vw] will-change-transform"
              >
                <img
                  src={ch.diorama}
                  alt={ch.dioramaAlt}
                  width={ch.width}
                  height={ch.height}
                  loading="eager"
                  decoding="async"
                  className="diorama-blend max-h-[86svh] w-[60vw] max-w-[900px] select-none object-contain"
                  draggable={false}
                />
              </motion.div>
            ))}
          </div>

          {/* MOBILE COHESIVE LAYOUT (< lg): Visual FIRST -> Tightly paired headline/CTAs -> Minimal switcher pill (one centered balanced unit, zero dead voids!) */}
          <div className="relative z-10 flex w-full flex-col items-center px-5 pt-16 pb-4 lg:hidden">
            {/* 1. Prominent Centered 3D Visual */}
            <div className="relative h-[40svh] min-h-[250px] max-h-[380px] w-full max-w-[460px] overflow-hidden">
              {scenes.map(({ ch, opacity, scale, y }) => (
                <motion.div
                  key={ch.id}
                  style={{ opacity, scale, y }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
                >
                  <img
                    src={ch.diorama}
                    alt={ch.dioramaAlt}
                    width={ch.width}
                    height={ch.height}
                    loading="eager"
                    decoding="async"
                    className="diorama-blend max-h-full w-full select-none object-contain object-center"
                    draggable={false}
                  />
                </motion.div>
              ))}
            </div>

            {/* 2. Tightly Paired Editorial Copy directly beneath visual */}
            <div className="mt-4 w-full max-w-[360px] text-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                    {current.index} · {current.eyebrow}
                  </p>
                  <h1 className="mt-1.5 font-serif text-[30px] font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-[36px]">
                    {current.title}
                  </h1>
                  <p className="mt-2 text-[13.5px] leading-[1.52] text-ink-secondary">
                    {current.tagline}
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDrawerItem(current.drawer)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-5 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(15,95,122,0.18)] active:scale-[0.98]"
                    >
                      <span>Explore {current.label}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>
                    <Link
                      href="/donate"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-hairline-strong bg-white px-4 text-[13px] font-medium text-ink active:scale-[0.98]"
                    >
                      <HeartHandshake className="h-4 w-4 text-accent" strokeWidth={1.65} />
                      <span>Donate</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 3. Compact Chapter Pill directly tucked beneath CTAs */}
            <div className="mt-5 flex flex-col gap-1.5 rounded-full border border-hairline bg-white p-1 shadow-[0_6px_20px_rgba(18,28,33,0.06)]">
              <div className="flex items-center gap-1">
                {CHAPTERS.map((ch, idx) => {
                  const active = idx === chapterIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                        active ? "bg-accent text-white" : "text-ink-secondary"
                      }`}
                    >
                      {ch.shortLabel}
                    </button>
                  );
                })}
              </div>
              <div className="mx-2.5 h-[2px] overflow-hidden rounded-full bg-ink/8">
                <motion.div
                  style={{ scaleX: progressFill }}
                  className="h-full w-full origin-left bg-accent"
                />
              </div>
            </div>
          </div>

          {/* DESKTOP EDITORIAL COPY (lg+) */}
          <div className="relative z-10 mx-auto hidden w-full max-w-[1360px] flex-1 items-center px-12 pt-12 lg:flex">
            <div className="max-w-[420px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-accent">
                    {current.index} · {current.eyebrow}
                  </p>

                  <h1 className="mt-2.5 font-serif text-[56px] font-medium leading-[1.05] tracking-[-0.025em] text-ink">
                    {current.title}
                  </h1>

                  <p className="mt-3.5 max-w-[380px] text-[15.5px] leading-[1.6] text-ink-secondary">
                    {current.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {current.stateChips.map((st) => (
                      <span
                        key={st}
                        className="rounded-md border border-hairline bg-white px-2.5 py-0.5 text-[11.5px] font-medium text-ink-secondary"
                      >
                        {st}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setDrawerItem(current.drawer)}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-[13.5px] font-semibold text-white shadow-[0_8px_22px_rgba(15,95,122,0.18)] transition-colors hover:bg-accent-hover active:scale-[0.98]"
                    >
                      <span>Explore {current.label}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>

                    <Link
                      href="/donate"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-hairline-strong bg-white px-5 text-[13.5px] font-medium text-ink transition-colors hover:bg-raised"
                    >
                      <HeartHandshake className="h-4 w-4 text-accent" strokeWidth={1.65} />
                      <span>Donate</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* DESKTOP BOTTOM CONTROLS (lg+) */}
          <div className="relative z-20 mx-auto hidden w-full max-w-[1360px] flex-none items-end justify-between gap-4 px-12 pb-6 lg:flex">
            <div className="flex flex-col gap-1.5 rounded-full border border-hairline bg-white/92 p-1.5 shadow-[0_8px_24px_rgba(18,28,33,0.06)] backdrop-blur-md">
              <div className="flex items-center gap-1">
                {CHAPTERS.map((ch, idx) => {
                  const active = idx === chapterIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-200 ${
                        active
                          ? "bg-accent text-white shadow-sm"
                          : "text-ink-secondary hover:bg-raised hover:text-ink"
                      }`}
                    >
                      {ch.index} {ch.label}
                    </button>
                  );
                })}
              </div>
              <div className="mx-2.5 h-[2px] overflow-hidden rounded-full bg-ink/8">
                <motion.div
                  style={{ scaleX: progressFill }}
                  className="h-full w-full origin-left bg-accent"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.button
                  key={current.id}
                  type="button"
                  onClick={() => setDrawerItem(current.drawer)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="flex items-center gap-3 rounded-2xl border border-hairline bg-white p-2 pr-4 text-left shadow-[0_8px_24px_rgba(18,28,33,0.06)] transition-colors hover:bg-raised"
                >
                  <img
                    src={current.thumb}
                    alt={current.thumbAlt}
                    width={96}
                    height={72}
                    loading="eager"
                    decoding="async"
                    className="h-12 w-16 shrink-0 rounded-xl object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-accent">
                      {current.statValue}
                    </p>
                    <p className="text-[12.5px] font-semibold text-ink">
                      Field photo brief
                    </p>
                    <p className="max-w-[185px] truncate text-[11px] text-ink-muted">
                      {current.statLabel}
                    </p>
                  </div>
                </motion.button>
              </AnimatePresence>

              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink-muted">
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
            </div>
          </div>
        </div>
      </section>

      <DetailDrawer item={drawerItem} onClose={() => setDrawerItem(null)} />
    </>
  );
}
