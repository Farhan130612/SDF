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
  titlePre: string;
  titleEm: string;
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
    eyebrow: "Sustainable Development Foundation · Since 2014",
    titlePre: "Shaping ",
    titleEm: "better futures.",
    tagline:
      "Community-led agriculture, clean water, solar energy, education, healthcare and livelihoods across India.",
    stateChips: ["North", "East & NE", "West & Central"],
    diorama: "/images/dioramas/india-sdf-living.webp",
    dioramaAlt:
      "3D isometric map of India representing Sustainable Development Foundation with farms, tractor, spray drone, school, stepwell pond, solar panels, fish cages and health clinic",
    width: 1680,
    height: 1302,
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
    titlePre: "Skills, farms & ",
    titleEm: "resilience.",
    tagline:
      "Farmer mechanisation, youth skilling, nutrition kitchens and solar hill villages across Northern India.",
    stateChips: ["J&K", "HP", "Punjab", "Uttarakhand", "Haryana", "Delhi", "UP"],
    diorama: "/images/dioramas/north-india.webp",
    dioramaAlt:
      "3D miniature diorama of golden mustard and wheat fields, tractor, agricultural spray drone and village training courtyard across Northern India",
    width: 1680,
    height: 970,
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
    titlePre: "Livelihoods & ",
    titleEm: "healthcare.",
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
    titlePre: "Future ",
    titleEm: "farming.",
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

  // Ultra-smooth damped spring for large-scale full-screen scroll transitions
  const p = useSpring(scrollYProgress, {
    stiffness: 54,
    damping: 22,
    mass: 0.45,
    restDelta: 0.0008,
  });

  // Wide overlapping dissolve windows (GPU opacity + transform only)
  const s0Opacity = useTransform(p, [0, 0.16, 0.3], [1, 1, 0]);
  const s0Scale = useTransform(p, [0, 0.3], [0.98, 1.16]);
  const s0Y = useTransform(p, [0, 0.3], [0, -14]);

  const s1Opacity = useTransform(p, [0.18, 0.31, 0.44, 0.57], [0, 1, 1, 0]);
  const s1Scale = useTransform(p, [0.18, 0.57], [0.93, 1.14]);
  const s1Y = useTransform(p, [0.18, 0.57], [16, -12]);

  const s2Opacity = useTransform(p, [0.45, 0.58, 0.71, 0.84], [0, 1, 1, 0]);
  const s2Scale = useTransform(p, [0.45, 0.84], [0.93, 1.14]);
  const s2Y = useTransform(p, [0.45, 0.84], [16, -12]);

  const s3Opacity = useTransform(p, [0.72, 0.85, 1], [0, 1, 1]);
  const s3Scale = useTransform(p, [0.72, 1], [0.93, 1.12]);
  const s3Y = useTransform(p, [0.72, 1], [16, -8]);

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
        className="relative h-[420vh] w-full bg-[#f3ede2]"
      >
        <div className="sticky top-0 flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden bg-[#f3ede2]">
          {/* Desktop full-screen right-centered 3D model stage (tightly cropped high-res WebPs fill screen boldly) */}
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

          {/* Row 1: Concise Editorial Copy Block */}
          <div className="relative z-10 mx-auto w-full max-w-[1360px] flex-none px-5 pt-[76px] sm:px-8 sm:pt-[84px] lg:flex lg:flex-1 lg:items-center lg:px-12 lg:pt-12">
            <div className="max-w-[400px] text-center lg:text-left mx-auto lg:mx-0">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-earth sm:text-[11.5px]">
                    {current.index} · {current.eyebrow}
                  </p>

                  <h1 className="mt-1.5 font-serif text-[32px] font-medium leading-[1.04] tracking-[-0.025em] text-ink sm:text-[46px] lg:mt-2.5 lg:text-[58px]">
                    <span>{current.titlePre}</span>
                    <em className="font-normal italic text-accent">{current.titleEm}</em>
                  </h1>

                  <p className="mt-2 mx-auto max-w-[360px] text-[13.5px] leading-[1.52] text-ink-secondary sm:text-[15px] lg:mx-0 lg:mt-3 lg:text-[15.5px]">
                    {current.tagline}
                  </p>

                  {/* State chips on tablet/desktop only so mobile gives maximum space to the giant centered 3D map */}
                  <div className="mt-3 hidden flex-wrap justify-center gap-1.5 sm:flex lg:justify-start">
                    {current.stateChips.map((st) => (
                      <span
                        key={st}
                        className="rounded-full border border-hairline bg-white/75 px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary"
                      >
                        {st}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5 lg:mt-5 lg:justify-start">
                    <button
                      type="button"
                      onClick={() => setDrawerItem(current.drawer)}
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-[13px] font-semibold text-[#faf7f2] shadow-[0_8px_22px_rgba(35,83,58,0.2)] transition-colors hover:bg-accent-hover active:scale-[0.98] sm:h-11 sm:text-[13.5px]"
                    >
                      <span>Explore {current.label}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>

                    <Link
                      href="/donate"
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-hairline-strong bg-white/80 px-4.5 text-[13px] font-medium text-ink backdrop-blur-sm transition-colors hover:bg-white sm:h-11 sm:text-[13.5px]"
                    >
                      <HeartHandshake className="h-4 w-4 text-earth" strokeWidth={1.65} />
                      <span>Donate</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Row 2 (Mobile & Tablet ONLY): Massive, crisp, dead-center 3D diorama viewport */}
          <div className="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden px-1 py-2 lg:hidden">
            {scenes.map(({ ch, opacity, scale, y }) => (
              <motion.div
                key={ch.id}
                style={{ opacity, scale, y }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center px-2 will-change-transform"
              >
                <img
                  src={ch.diorama}
                  alt={ch.dioramaAlt}
                  width={ch.width}
                  height={ch.height}
                  loading="eager"
                  decoding="async"
                  className="diorama-blend max-h-[96%] w-[98%] max-w-[520px] select-none object-contain object-center"
                  draggable={false}
                />
              </motion.div>
            ))}
          </div>

          {/* Row 3: Minimal Floating Chapter Pill */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-none items-end justify-between gap-4 px-3 pb-4 pt-1 sm:px-8 sm:pb-6 lg:px-12">
            <div className="mx-auto flex max-w-full flex-col gap-1.5 rounded-full border border-hairline bg-white/82 p-1.5 shadow-[0_10px_30px_rgba(30,33,28,0.08)] backdrop-blur-md lg:mx-0">
              <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
                {CHAPTERS.map((ch, idx) => {
                  const active = idx === chapterIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-200 sm:px-3.5 sm:text-[12px] ${
                        active
                          ? "bg-accent text-[#faf7f2] shadow-sm"
                          : "text-ink-secondary hover:bg-raised hover:text-ink"
                      }`}
                    >
                      <span className="hidden sm:inline">
                        {ch.index} {ch.label}
                      </span>
                      <span className="sm:hidden">{ch.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mx-2.5 h-[2px] overflow-hidden rounded-full bg-ink/8">
                <motion.div
                  style={{ scaleX: progressFill }}
                  className="h-full w-full origin-left bg-earth"
                />
              </div>
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <AnimatePresence mode="wait" initial={false}>
                <motion.button
                  key={current.id}
                  type="button"
                  onClick={() => setDrawerItem(current.drawer)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="flex items-center gap-3 rounded-2xl border border-hairline bg-white/88 p-2 pr-4 text-left shadow-[0_10px_28px_rgba(30,33,28,0.09)] backdrop-blur-md transition-colors hover:bg-white"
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
                    <p className="text-[11px] font-semibold text-earth">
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
