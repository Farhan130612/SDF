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
      "Community-led agriculture, clean water, solar energy, education, healthcare and women's livelihoods across India.",
    stateChips: ["North", "East & NE", "West & Central"],
    diorama: "/images/dioramas/india-sdf-living.webp",
    dioramaAlt:
      "3D isometric map of India representing Sustainable Development Foundation with farms, tractor, spray drone, school, stepwell pond, solar panels, fish cages and health clinic",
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
      "Farmer mechanisation, youth skilling, nutrition kitchens and solar-powered hill villages across Northern India.",
    stateChips: ["J&K", "HP", "Punjab", "Uttarakhand", "Haryana", "Delhi", "UP"],
    diorama: "/images/dioramas/north-india.webp",
    dioramaAlt:
      "3D miniature diorama of golden mustard and wheat fields, tractor, agricultural spray drone and village training courtyard across Northern India",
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
    shortLabel: "East & NE",
    index: "03",
    eyebrow: "East & Northeast · 5 States",
    titlePre: "Livelihoods & ",
    titleEm: "healthcare.",
    tagline:
      "Hirakud cage fisheries, 907 ASHA e-scooters, rural enterprise clusters and community institutions.",
    stateChips: ["Odisha", "Bihar", "Jharkhand", "West Bengal", "Assam"],
    diorama: "/images/dioramas/odisha.webp",
    dioramaAlt:
      "3D miniature diorama of Hirakud floating fish cages, rural clinic with teal electric scooter, and terracotta craft courtyard in Eastern India",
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
      "Modern women's farm school in Goa, 8 major projects in Maharashtra, and clean-energy rural hubs across MP, Gujarat & Rajasthan.",
    stateChips: ["Maharashtra", "MP", "Rajasthan", "Gujarat", "Goa"],
    diorama: "/images/dioramas/goa-uttarakhand.webp",
    dioramaAlt:
      "3D miniature diorama of a glass polyhouse, drip-irrigated millet terraces, solar panel arrays and rural cottages",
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

  // Silky damped spring so scroll transitions glide smoothly on mouse wheel & touch
  const p = useSpring(scrollYProgress, {
    stiffness: 62,
    damping: 24,
    mass: 0.4,
    restDelta: 0.0008,
  });

  // Wide overlapping dissolve windows (GPU opacity + transform only) for seamless cinematic flow
  const s0Opacity = useTransform(p, [0, 0.16, 0.29], [1, 1, 0]);
  const s0Scale = useTransform(p, [0, 0.29], [1.0, 1.2]);
  const s0Y = useTransform(p, [0, 0.29], [0, -14]);

  const s1Opacity = useTransform(p, [0.18, 0.3, 0.44, 0.56], [0, 1, 1, 0]);
  const s1Scale = useTransform(p, [0.18, 0.56], [0.94, 1.16]);
  const s1Y = useTransform(p, [0.18, 0.56], [16, -12]);

  const s2Opacity = useTransform(p, [0.45, 0.57, 0.71, 0.83], [0, 1, 1, 0]);
  const s2Scale = useTransform(p, [0.45, 0.83], [0.94, 1.16]);
  const s2Y = useTransform(p, [0.45, 0.83], [16, -12]);

  const s3Opacity = useTransform(p, [0.72, 0.84, 1], [0, 1, 1]);
  const s3Scale = useTransform(p, [0.72, 1], [0.94, 1.14]);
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

  return (
    <>
      <section
        ref={stageRef}
        data-parallax-hero
        aria-label="Interactive 3D journey across SDF regions in India"
        className="relative h-[420vh] w-full bg-[#f3ede2]"
      >
        {/*
          Mobile (< lg): Clean 3-row flex column (headline | diorama | pill) so elements NEVER overlap.
          Desktop (lg+): Full-bleed edge-to-edge editorial composition with diorama sweeping across the right stage.
        */}
        <div className="sticky top-0 flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden bg-[#f3ede2]">
          {/* Desktop background diorama stage (hidden on mobile where diorama gets its own dedicated non-overlapping row) */}
          <div className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex">
            {[
              { ch: CHAPTERS[0], opacity: s0Opacity, scale: s0Scale, y: s0Y, x: "11%", w: "w-[88%] max-w-[1200px]" },
              { ch: CHAPTERS[1], opacity: s1Opacity, scale: s1Scale, y: s1Y, x: "14%", w: "w-[82%] max-w-[1140px]" },
              { ch: CHAPTERS[2], opacity: s2Opacity, scale: s2Scale, y: s2Y, x: "3%", w: "w-[92%] max-w-[1260px]" },
              { ch: CHAPTERS[3], opacity: s3Opacity, scale: s3Scale, y: s3Y, x: "14%", w: "w-[82%] max-w-[1140px]" },
            ].map(({ ch, opacity, scale, y, x, w }) => (
              <motion.div
                key={ch.id}
                style={{ opacity, scale, y, x }}
                className="absolute inset-0 flex items-center justify-center px-6 will-change-transform"
              >
                <div className={`relative aspect-[16/9] ${w}`}>
                  <img
                    src={ch.diorama}
                    alt={ch.dioramaAlt}
                    width={1344}
                    height={756}
                    loading="eager"
                    decoding="async"
                    className="diorama-blend h-full w-full select-none object-contain"
                    draggable={false}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 1: Editorial Copy Block (never overlaps diorama on mobile OR desktop) */}
          <div className="relative z-10 mx-auto w-full max-w-[1360px] flex-none px-5 pt-[76px] sm:px-8 sm:pt-[86px] lg:flex lg:flex-1 lg:items-center lg:px-12 lg:pt-12">
            <div className="max-w-[440px]">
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

                  <h1 className="mt-2 font-serif text-[32px] font-medium leading-[1.04] tracking-[-0.025em] text-ink sm:text-[46px] lg:mt-2.5 lg:text-[58px]">
                    <span>{current.titlePre}</span>
                    <em className="font-normal italic text-accent">{current.titleEm}</em>
                  </h1>

                  <p className="mt-2.5 max-w-[380px] text-[13.5px] leading-[1.55] text-ink-secondary sm:text-[15px] lg:mt-3 lg:text-[15.5px]">
                    {current.tagline}
                  </p>

                  {/* Regional State Chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {current.stateChips.map((st) => (
                      <span
                        key={st}
                        className="rounded-full border border-hairline bg-white/75 px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary"
                      >
                        {st}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 lg:mt-5">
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

          {/* Row 2 (Mobile & Tablet ONLY): Dedicated non-overlapping 3D diorama viewport */}
          <div className="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden px-2 lg:hidden">
            {[
              { ch: CHAPTERS[0], opacity: s0Opacity, scale: s0Scale, y: s0Y },
              { ch: CHAPTERS[1], opacity: s1Opacity, scale: s1Scale, y: s1Y },
              { ch: CHAPTERS[2], opacity: s2Opacity, scale: s2Scale, y: s2Y },
              { ch: CHAPTERS[3], opacity: s3Opacity, scale: s3Scale, y: s3Y },
            ].map(({ ch, opacity, scale, y }) => (
              <motion.div
                key={ch.id}
                style={{ opacity, scale, y }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center px-2 will-change-transform"
              >
                <img
                  src={ch.diorama}
                  alt={ch.dioramaAlt}
                  width={1344}
                  height={756}
                  loading="eager"
                  decoding="async"
                  className="diorama-blend max-h-full w-full max-w-[540px] select-none object-contain"
                  draggable={false}
                />
              </motion.div>
            ))}
          </div>

          {/* Row 3: Floating Borderless Controls at Bottom */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-none items-end justify-between gap-4 px-3 pb-4 pt-1 sm:px-8 sm:pb-6 lg:px-12">
            <div className="mx-auto flex max-w-full flex-col gap-1.5 rounded-full border border-hairline bg-white/82 p-1.5 shadow-[0_10px_30px_rgba(30,33,28,0.08)] backdrop-blur-md lg:mx-0">
              <div className="no-scrollbar flex items-center gap-0.5 overflow-x-auto sm:gap-1">
                {CHAPTERS.map((ch, idx) => {
                  const active = idx === chapterIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 sm:px-3.5 sm:text-[12px] ${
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

            {/* Subtle Desktop Field Photo Preview Chip */}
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
