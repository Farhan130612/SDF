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
    label: "India",
    shortLabel: "India",
    index: "01",
    eyebrow: "Registered Trust · Since 2014",
    titlePre: "Shaping ",
    titleEm: "better futures.",
    tagline:
      "Scroll to travel across India's regions where SDF builds community-led health, livelihoods, water and farming.",
    diorama: "/images/dioramas/india-relief.webp",
    dioramaAlt: "3D sculpted topographic relief map of India highlighting SDF operational hubs",
    thumb: "/images/sdf/climate-event-session.webp",
    thumbAlt: "Farmers at SDF Integrated Climate Adaptation workshop",
    statValue: "15 States",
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
    id: "odisha",
    label: "Odisha",
    shortLabel: "Odisha",
    index: "02",
    eyebrow: "Eastern Hub · Odisha",
    titlePre: "Livelihoods & ",
    titleEm: "healthcare.",
    tagline:
      "Hirakud cage fisheries, 907 electric scooters for ASHA workers and terracotta craft clusters.",
    diorama: "/images/dioramas/odisha.webp",
    dioramaAlt: "3D miniature diorama of Hirakud fish cages, rural health clinic with e-scooter, and terracotta craft courtyard in Odisha",
    thumb: "/images/sdf/hirakud-fish-farming.webp",
    thumbAlt: "Circular cage fish farming rings in Hirakud, Odisha",
    statValue: "907",
    statLabel: "ASHA scooters & 1,000 fisher families",
    drawer: {
      eyebrow: "Odisha Field Hub",
      title: "Hirakud Fisheries, Health Mobility & Artisan Crafts",
      location: "Hirakud, Jharsuguda & Sambalpur, Odisha",
      statValue: "907",
      statLabel: "ASHA workers equipped with e-scooters",
      image: "/images/sdf/hirakud-fish-farming.webp",
      description:
        "Across Odisha, SDF empowers fishing communities in Hirakud with modern cage aquaculture, equips 907 ASHA health workers with electric scooters and medical kits, and preserves terracotta and applique crafts under master artisans.",
      highlights: [
        "1,000 fisherman families supported in Hirakud",
        "907 electric scooters & medical kits for ASHA workers",
        "Guru Shishya Hastashilp craft training in Jharsuguda & Sambalpur",
      ],
      primaryHref: "/programs/agriculture",
      primaryLabel: "Explore Agriculture",
    },
  },
  {
    id: "north",
    label: "Delhi & UP",
    shortLabel: "North",
    index: "03",
    eyebrow: "Northern Hubs · Delhi, Haryana & UP",
    titlePre: "Skills & ",
    titleEm: "mechanisation.",
    tagline:
      "Tractor and drone training for women farmers, youth skilling in Mewat and nutrition drives in Delhi.",
    diorama: "/images/dioramas/north-india.webp",
    dioramaAlt: "3D miniature diorama of mustard and wheat fields, compact tractor, spray drone, and rural training courtyard in Northern India",
    thumb: "/images/sdf/women-tractor-training.webp",
    thumbAlt: "Rural women attending tractor driving and farm mechanisation training",
    statValue: "1,600",
    statLabel: "ITI students & 1,250+ mothers & children",
    drawer: {
      eyebrow: "Northern India Hubs",
      title: "Nutrition, Youth Skilling & Women Mechanisation",
      location: "Delhi, Haryana (Nuh) & UP (Mirzapur, Bulandshahr)",
      statValue: "1,600",
      statLabel: "ITI students trained on farm machinery",
      image: "/images/sdf/farmer-drone-training.webp",
      description:
        "From Nutritional Week community kitchens in Delhi slums to tractor driving training for rural women in Uttar Pradesh and youth skill centres in Mewat, SDF connects practical skills directly to dignified livelihoods.",
      highlights: [
        "Nutritional Week reaching 1,250+ mothers and children in Delhi",
        "Hands-on farmer training programmes in Mirzapur, UP",
        "Transgender community enterprise skilling in Delhi",
      ],
      primaryHref: "/programs/gender",
      primaryLabel: "Explore Gender & Training",
    },
  },
  {
    id: "west-hills",
    label: "Goa & UK",
    shortLabel: "Goa & UK",
    index: "04",
    eyebrow: "Coast & Hills · Goa & Uttarakhand",
    titlePre: "Future ",
    titleEm: "farming.",
    tagline:
      "A 10-acre women's farm school in Goa paired with solar-powered hill villages in Uttarakhand.",
    diorama: "/images/dioramas/goa-uttarakhand.webp",
    dioramaAlt: "3D miniature diorama combining a glass polyhouse, drip-irrigated millet terraces, and solar-powered Himalayan stone cottages",
    thumb: "/images/sdf/millets-climate-crops.webp",
    thumbAlt: "Golden climate-smart millet crops in morning light",
    statValue: "600 / yr",
    statLabel: "Women farmers trained annually in Goa",
    drawer: {
      eyebrow: "Goa & Uttarakhand",
      title: "Modern Farm School & Solar Rural Enterprises",
      location: "Goa (10 acres) & Uttarkashi, Uttarakhand",
      statValue: "600 / yr",
      statLabel: "Women farmers trained annually",
      image: "/images/sdf/organic-farming.webp",
      description:
        "On a 10-acre demonstration school in Goa, two-month cohorts train women farmers in drone-assisted precision agriculture and water management. In Uttarakhand, solar power supports remote villages and local Uttarkashi artisans.",
      highlights: [
        "Farm to Future: 10-acre modern farm school in Goa",
        "Solar streetlights, irrigation pumps and cold storage in Uttarakhand",
        "Craft Artisan Uttarakhand Project in Uttarkashi",
      ],
      primaryHref: "/programs/environment",
      primaryLabel: "Explore Environment",
    },
  },
];

// Measured pin coordinates matching the rendered terracotta pins on india-relief.webp (1344x756)
const INDIA_PINS = [
  { id: "uttarakhand", label: "Uttarakhand", x: "48.4%", y: "26.7%", chapterIdx: 3 },
  { id: "delhi-up", label: "Delhi & UP", x: "43.9%", y: "30.9%", chapterIdx: 2 },
  { id: "odisha", label: "Odisha", x: "60.9%", y: "55.7%", chapterIdx: 1 },
  { id: "goa", label: "Goa", x: "37.6%", y: "70.0%", chapterIdx: 3 },
];

export function IndiaParallaxHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);
  const [drawerItem, setDrawerItem] = useState<DrawerPayload | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Seamless crossfades + slow cinematic zoom-in camera choreography across all 4 Blender dioramas
  const s0Opacity = useTransform(p, [0, 0.21, 0.29], [1, 1, 0]);
  const s0Scale = useTransform(p, [0, 0.29], [1.0, 1.32]);
  const s0Y = useTransform(p, [0, 0.29], [0, -18]);

  const s1Opacity = useTransform(p, [0.21, 0.29, 0.46, 0.54], [0, 1, 1, 0]);
  const s1Scale = useTransform(p, [0.21, 0.54], [0.95, 1.22]);
  const s1Y = useTransform(p, [0.21, 0.54], [18, -14]);

  const s2Opacity = useTransform(p, [0.46, 0.54, 0.71, 0.79], [0, 1, 1, 0]);
  const s2Scale = useTransform(p, [0.46, 0.79], [0.95, 1.22]);
  const s2Y = useTransform(p, [0.46, 0.79], [18, -14]);

  const s3Opacity = useTransform(p, [0.71, 0.79, 1], [0, 1, 1]);
  const s3Scale = useTransform(p, [0.71, 1], [0.95, 1.2]);
  const s3Y = useTransform(p, [0.71, 1], [18, -10]);

  const progressFill = useTransform(p, [0, 1], [0.25, 1]);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      if (v < 0.25) setChapterIdx(0);
      else if (v < 0.5) setChapterIdx(1);
      else if (v < 0.75) setChapterIdx(2);
      else setChapterIdx(3);
    });
    return () => unsub();
  }, [scrollYProgress]);

  function jumpToChapter(idx: number) {
    const stage = stageRef.current;
    if (!stage) return;
    const targetFrac = [0.02, 0.37, 0.62, 0.9][idx] ?? 0;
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
        className="relative h-[400vh] w-full bg-[#f3ede2]"
      >
        {/* True edge-to-edge full-screen stage matching exact flat-field #f3ede2 diorama sweep */}
        <div className="sticky top-0 flex h-[100svh] min-h-[600px] w-full flex-col justify-between overflow-hidden bg-[#f3ede2]">
          {/* Full-screen 3D Blender Diorama Camera Stack */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-24 sm:pt-14 lg:pt-0">
            {/* Chapter 01: India 3D Topographic Relief Sculpture + locked terracotta hotspots */}
            <motion.div
              style={{
                opacity: s0Opacity,
                scale: s0Scale,
                y: s0Y,
                x: isDesktop ? "11%" : "0%",
                pointerEvents: chapterIdx === 0 ? "auto" : "none",
              }}
              className="absolute inset-0 flex items-center justify-center px-1 sm:px-6 will-change-transform"
            >
              <div className="relative aspect-[16/9] w-[116%] max-w-[1180px] lg:w-[88%]">
                <img
                  src={CHAPTERS[0].diorama}
                  alt={CHAPTERS[0].dioramaAlt}
                  width={1344}
                  height={756}
                  loading="eager"
                  decoding="async"
                  className="diorama-blend h-full w-full select-none object-contain"
                  draggable={false}
                />

                {/* Clickable hotspot anchors locked accurately over the 4 sculpted terracotta pins */}
                {INDIA_PINS.map((pin) => {
                  const activeHover = hoveredPin === pin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => jumpToChapter(pin.chapterIdx)}
                      onMouseEnter={() => setHoveredPin(pin.id)}
                      onMouseLeave={() => setHoveredPin(null)}
                      aria-label={`Zoom to ${pin.label}`}
                      style={{ left: pin.x, top: pin.y }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-2.5 focus-visible:outline-2"
                    >
                      <span className="absolute inset-1 rounded-full bg-[#c26d2d]/25 transition-transform duration-300 group-hover:scale-150" />
                      <span className="relative block h-2.5 w-2.5 rounded-full border border-white bg-[#c26d2d] shadow-sm transition-transform duration-200 group-hover:scale-125 sm:h-3 sm:w-3" />
                      <span
                        className={`pointer-events-none absolute left-1/2 -top-7 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1e211c]/90 px-2.5 py-0.5 text-[11px] font-medium text-[#faf7f2] shadow-md transition-all duration-200 ${
                          activeHover
                            ? "opacity-100 -translate-y-0.5"
                            : "opacity-0 translate-y-1 lg:group-hover:opacity-100"
                        }`}
                      >
                        {pin.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Chapter 02: Odisha 3D Diorama (Hirakud fisheries, clinic e-scooter, craft courtyard) */}
            <motion.div
              style={{
                opacity: s1Opacity,
                scale: s1Scale,
                y: s1Y,
                x: isDesktop ? "3%" : "0%",
              }}
              className="absolute inset-0 flex items-center justify-center px-1 sm:px-6 will-change-transform"
            >
              <div className="relative aspect-[16/9] w-[112%] max-w-[1260px] lg:w-[92%]">
                <img
                  src={CHAPTERS[1].diorama}
                  alt={CHAPTERS[1].dioramaAlt}
                  width={1344}
                  height={756}
                  loading="eager"
                  decoding="async"
                  className="diorama-blend h-full w-full select-none object-contain"
                  draggable={false}
                />
              </div>
            </motion.div>

            {/* Chapter 03: North India 3D Diorama (mustard, wheat, tractor, spray drone, training courtyard) */}
            <motion.div
              style={{
                opacity: s2Opacity,
                scale: s2Scale,
                y: s2Y,
                x: isDesktop ? "14%" : "0%",
              }}
              className="absolute inset-0 flex items-center justify-center px-1 sm:px-6 will-change-transform"
            >
              <div className="relative aspect-[16/9] w-[108%] max-w-[1140px] lg:w-[80%]">
                <img
                  src={CHAPTERS[2].diorama}
                  alt={CHAPTERS[2].dioramaAlt}
                  width={1344}
                  height={756}
                  loading="eager"
                  decoding="async"
                  className="diorama-blend h-full w-full select-none object-contain"
                  draggable={false}
                />
              </div>
            </motion.div>

            {/* Chapter 04: Goa & Uttarakhand 3D Diorama (polyhouse, millet terraces, solar cottages) */}
            <motion.div
              style={{
                opacity: s3Opacity,
                scale: s3Scale,
                y: s3Y,
                x: isDesktop ? "14%" : "0%",
              }}
              className="absolute inset-0 flex items-center justify-center px-1 sm:px-6 will-change-transform"
            >
              <div className="relative aspect-[16/9] w-[108%] max-w-[1140px] lg:w-[82%]">
                <img
                  src={CHAPTERS[3].diorama}
                  alt={CHAPTERS[3].dioramaAlt}
                  width={1344}
                  height={756}
                  loading="eager"
                  decoding="async"
                  className="diorama-blend h-full w-full select-none object-contain"
                  draggable={false}
                />
              </div>
            </motion.div>
          </div>

          {/* Left Editorial Overlay (subtle soft scrim behind text on narrow screens) */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-5 pb-4 pt-20 sm:px-8 sm:pt-24 lg:justify-center lg:px-12 lg:pt-12">
            <div className="max-w-[430px] rounded-2xl bg-[#f4efe5]/55 backdrop-blur-[2px] lg:bg-transparent lg:backdrop-blur-0 p-1 lg:p-0">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-earth">
                    {current.index} · {current.eyebrow}
                  </p>

                  <h1 className="mt-2.5 font-serif text-[36px] font-medium leading-[1.03] tracking-[-0.025em] text-ink sm:text-[52px] lg:text-[60px]">
                    <span>{current.titlePre}</span>
                    <em className="font-normal italic text-accent">{current.titleEm}</em>
                  </h1>

                  <p className="mt-3 max-w-[360px] text-[14px] leading-[1.6] text-ink-secondary sm:text-[15.5px]">
                    {current.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDrawerItem(current.drawer)}
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-[13.5px] font-semibold text-[#faf7f2] shadow-[0_8px_22px_rgba(35,83,58,0.22)] transition-colors hover:bg-accent-hover active:scale-[0.98] sm:h-11"
                    >
                      <span>Explore {current.label}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>

                    <Link
                      href="/donate"
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-hairline-strong bg-white/75 px-4.5 text-[13.5px] font-medium text-ink backdrop-blur-sm transition-colors hover:bg-white sm:h-11"
                    >
                      <HeartHandshake className="h-4 w-4 text-earth" strokeWidth={1.65} />
                      <span>Donate</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Floating Borderless Controls at Bottom (zero full-width division bar) */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1360px] items-end justify-between gap-4 px-4 pb-5 sm:px-8 sm:pb-6 lg:px-12">
            {/* Compact floating chapter switcher pill */}
            <div className="mx-auto flex flex-col gap-1.5 rounded-full border border-hairline bg-white/78 p-1.5 shadow-[0_10px_30px_rgba(30,33,28,0.08)] backdrop-blur-md lg:mx-0">
              <div className="flex items-center gap-1">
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

            {/* Subtle Desktop Field Photo Preview Chip (click to inspect real SDF photos) */}
            <div className="hidden items-center gap-3 lg:flex">
              <AnimatePresence mode="wait" initial={false}>
                <motion.button
                  key={current.id}
                  type="button"
                  onClick={() => setDrawerItem(current.drawer)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="flex items-center gap-3 rounded-2xl border border-hairline bg-white/86 p-2 pr-4 text-left shadow-[0_10px_28px_rgba(30,33,28,0.09)] backdrop-blur-md transition-colors hover:bg-white"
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
                    <p className="max-w-[180px] truncate text-[11px] text-ink-muted">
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
