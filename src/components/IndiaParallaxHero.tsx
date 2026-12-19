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
import indiaMap from "@svg-maps/india";
import { ArrowDown, ArrowUpRight, HeartHandshake, MapPin } from "lucide-react";
import { DetailDrawer, type DrawerPayload } from "./DetailDrawer";

type Chapter = {
  id: string;
  label: string;
  index: string;
  eyebrow: string;
  titlePre: string;
  titleEm: string;
  tagline: string;
  activeStates: string[];
  pinState: string;
  image: string;
  imageAlt: string;
  statValue: string;
  statLabel: string;
  drawer: DrawerPayload;
};

const CHAPTERS: Chapter[] = [
  {
    id: "india",
    label: "India",
    index: "01",
    eyebrow: "Registered Trust · Since 2014",
    titlePre: "Shaping ",
    titleEm: "better futures.",
    tagline: "Scroll to fly across India where SDF works with women, farmers and communities.",
    activeStates: ["or", "ga", "dl", "hr", "ut", "up"],
    pinState: "dl",
    image: "/images/sdf/rural-women-crafts.webp",
    imageAlt: "Rural Indian women weaving sustainable grass crafts",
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
    index: "02",
    eyebrow: "Eastern Hub · Odisha",
    titlePre: "Livelihoods & ",
    titleEm: "healthcare.",
    tagline: "Hirakud cage fisheries, 907 ASHA worker scooters and artisan craft clusters.",
    activeStates: ["or"],
    pinState: "or",
    image: "/images/sdf/hirakud-fish-farming.webp",
    imageAlt: "Circular cage fish farming rings in Hirakud, Odisha",
    statValue: "1,000+",
    statLabel: "Fisher families & 907 ASHA workers",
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
    index: "03",
    eyebrow: "Northern Hubs · Delhi, Haryana & UP",
    titlePre: "Skills & ",
    titleEm: "resilience.",
    tagline: "Nutrition drives, farmer mechanisation, youth skilling and women's collectives.",
    activeStates: ["dl", "hr", "up"],
    pinState: "up",
    image: "/images/sdf/women-tractor-training.webp",
    imageAlt: "Rural women attending tractor driving and farm mechanisation training",
    statValue: "1,250+",
    statLabel: "Mothers & children · Mirzapur & Nuh",
    drawer: {
      eyebrow: "Northern India Hubs",
      title: "Nutrition, Youth Skilling & Women Mechanisation",
      location: "Delhi, Haryana (Nuh) & UP (Mirzapur, Bulandshahr)",
      statValue: "1,600",
      statLabel: "ITI students trained on farm machinery",
      image: "/images/sdf/farmer-drone-training.webp",
      description:
        "From Nutritional Week community kitchens in Delhi slums to tractor driving training for rural women in Uttar Pradesh and youth skill centres in Mewat, SDF connects skills directly to dignified livelihoods.",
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
    index: "04",
    eyebrow: "Coast & Hills · Goa & Uttarakhand",
    titlePre: "Future ",
    titleEm: "farming.",
    tagline: "10-acre women's farm school in Goa and solar-powered hill villages in Uttarakhand.",
    activeStates: ["ga", "ut"],
    pinState: "ga",
    image: "/images/sdf/millets-climate-crops.webp",
    imageAlt: "Golden climate-smart millet crops against morning sky",
    statValue: "600 / yr",
    statLabel: "Women farmers trained in Goa",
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

type PinPos = { x: number; y: number };

export function IndiaParallaxHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [pinCoords, setPinCoords] = useState<Record<string, PinPos>>({});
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

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // 3D parallax camera transforms for the extruded India map
  const mapRotateX = useTransform(smoothProgress, [0, 0.35, 0.68, 1], [36, 20, 26, 14]);
  const mapRotateZ = useTransform(smoothProgress, [0, 0.35, 0.68, 1], [-7, 5, -4, 3]);
  const mapScale = useTransform(
    smoothProgress,
    [0, 0.35, 0.68, 1],
    isDesktop ? [0.92, 1.12, 1.16, 1.04] : [0.94, 1.06, 1.08, 1.0]
  );
  const mapY = useTransform(
    smoothProgress,
    [0, 0.35, 0.68, 1],
    isDesktop ? [14, -22, 26, -8] : [6, -10, 10, -4]
  );
  const mapX = useTransform(
    smoothProgress,
    [0, 0.35, 0.68, 1],
    isDesktop ? [0, -32, 18, 12] : [0, -8, 8, 0]
  );
  const shadowDepth = useTransform(smoothProgress, [0, 0.5, 1], [16, 24, 14]);
  const progressBarScale = useTransform(smoothProgress, [0, 1], [0.12, 1]);

  // Smooth atmosphere shift from Morning Stone -> Evening Pine synced to chapter 03 flip
  const bgOpacityEvening = useTransform(smoothProgress, [0, 0.45, 0.62, 1], [0, 0.06, 0.9, 0.98]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const coords: Record<string, PinPos> = {};
    for (const code of ["or", "ga", "dl", "hr", "ut", "up"]) {
      const pathEl = svg.querySelector<SVGPathElement>(`path[data-state-id="${code}"]`);
      if (pathEl) {
        const bbox = pathEl.getBBox();
        coords[code] = { x: bbox.x + bbox.width / 2, y: bbox.y + bbox.height / 2 };
      }
    }
    setPinCoords(coords);
  }, []);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      if (v < 0.25) setChapterIdx(0);
      else if (v < 0.55) setChapterIdx(1);
      else if (v < 0.82) setChapterIdx(2);
      else setChapterIdx(3);
    });
    return () => unsub();
  }, [scrollYProgress]);

  function jumpToChapter(idx: number) {
    const stage = stageRef.current;
    if (!stage) return;
    const targetFrac = [0.02, 0.38, 0.68, 0.94][idx] ?? 0;
    const scrollable = stage.offsetHeight - window.innerHeight;
    const top = stage.offsetTop + Math.max(0, scrollable * targetFrac);
    window.scrollTo({ top, behavior: "smooth" });
  }

  const current = CHAPTERS[chapterIdx];
  const isDark = chapterIdx >= 2;

  return (
    <>
      <section
        ref={stageRef}
        data-parallax-hero
        aria-label="Interactive 3D India parallax journey"
        className="relative h-[300vh] w-full bg-[#f4f1ea]"
      >
        <div className="sticky top-[71px] flex h-[calc(100svh-71px)] min-h-[560px] w-full flex-col justify-between overflow-hidden">
          {/* Morning Warm Stone Base Layer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#f4f1ea] via-[#ebe7dd] to-[#e1ded3]"
          />

          {/* Scroll-synced Atmospheric Shift to Deep Evening Pine */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: bgOpacityEvening }}
            className="absolute inset-0 bg-gradient-to-br from-[#0b1f18] via-[#102d22] to-[#081611]"
          />

          {/* Subtle architectural 1px grid lines */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
              isDark ? "text-white opacity-[0.07]" : "text-ink opacity-[0.045]"
            }`}
            style={{
              backgroundImage:
                "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />

          {/* Centerpiece Stage */}
          <div className="relative z-10 mx-auto grid w-full max-w-[1280px] flex-1 grid-cols-1 items-center gap-3 px-4 py-4 sm:gap-5 sm:px-6 sm:py-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
            {/* Left Minimal Headline & CTAs */}
            <div className="z-20 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p
                    className={`text-[11.5px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      isDark ? "text-[#7fd6c2]" : "text-accent"
                    }`}
                  >
                    {current.index} · {current.eyebrow}
                  </p>

                  <h1
                    className={`mt-3 font-serif text-[36px] font-medium leading-[1.03] tracking-[-0.025em] transition-colors sm:text-[50px] lg:text-[56px] ${
                      isDark ? "text-white" : "text-ink"
                    }`}
                  >
                    <span>{current.titlePre}</span>
                    <em className={`font-normal italic ${isDark ? "text-[#7fd6c2]" : "text-accent"}`}>
                      {current.titleEm}
                    </em>
                  </h1>

                  <p
                    className={`mt-3 max-w-md text-[14.5px] leading-[1.6] transition-colors sm:text-[16px] ${
                      isDark ? "text-white/75" : "text-ink-secondary"
                    }`}
                  >
                    {current.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDrawerItem(current.drawer)}
                      className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold transition-colors active:scale-[0.98] ${
                        isDark
                          ? "bg-[#7fd6c2] text-[#0c241b] hover:bg-[#9de6d4]"
                          : "bg-accent text-white hover:bg-accent-hover"
                      }`}
                    >
                      <span>Inspect {current.label}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>

                    <Link
                      href="/donate"
                      className={`inline-flex h-11 items-center gap-2 rounded-full border px-5 text-[13.5px] font-medium transition-colors ${
                        isDark
                          ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                          : "border-hairline-strong bg-white/80 text-ink hover:bg-white"
                      }`}
                    >
                      <HeartHandshake className="h-4 w-4" strokeWidth={1.6} />
                      <span>Donate</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: True 3D Extruded @svg-maps/india Stage + Floating Clickable Card */}
            <div
              className="relative flex flex-col items-center justify-center lg:col-span-7"
              style={{ perspective: "1200px" }}
            >
              <motion.div
                style={{
                  rotateX: mapRotateX,
                  rotateZ: mapRotateZ,
                  scale: mapScale,
                  y: mapY,
                  x: mapX,
                  transformStyle: "preserve-3d",
                }}
                className="relative w-full max-w-[215px] sm:max-w-[300px] lg:max-w-[400px] will-change-transform"
              >
                {/* 3D Extruded Depth Base Layers (true solid elevation beneath India) */}
                {[3, 2, 1].map((layer) => (
                  <motion.svg
                    key={layer}
                    aria-hidden="true"
                    viewBox={indiaMap.viewBox}
                    style={{
                      transform: `translateZ(${-layer * 10}px) translateY(${layer * 3.5}px)`,
                      opacity: 0.14 + (3 - layer) * 0.08,
                    }}
                    className="pointer-events-none absolute inset-0 h-auto w-full"
                  >
                    {indiaMap.locations.map((loc) => (
                      <path
                        key={loc.id}
                        d={loc.path}
                        fill={isDark ? "#030b08" : "#1d3d30"}
                      />
                    ))}
                  </motion.svg>
                ))}

                {/* Main Crisp Top Interactive SVG Layer */}
                <svg
                  ref={svgRef}
                  viewBox={indiaMap.viewBox}
                  role="img"
                  aria-label="3D parallax map of India highlighting SDF operational states"
                  className="relative z-10 h-auto w-full drop-shadow-[0_24px_30px_rgba(0,0,0,0.22)]"
                >
                  {indiaMap.locations.map((loc) => {
                    const isActive = current.activeStates.includes(loc.id);
                    const isKnownHub = ["or", "ga", "dl", "hr", "ut", "up"].includes(loc.id);

                    const fill = isActive
                      ? isDark
                        ? "#7fd6c2"
                        : "#1d5d42"
                      : isKnownHub
                      ? isDark
                        ? "#2d7057"
                        : "#8fb6a4"
                      : isDark
                      ? "rgba(255,255,255,0.16)"
                      : "#d6d9d1";

                    return (
                      <path
                        key={loc.id}
                        d={loc.path}
                        data-state-id={loc.id}
                        fill={fill}
                        stroke={isActive ? "#ffffff" : isDark ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.8)"}
                        strokeWidth={isActive ? 1.8 : 0.7}
                        strokeLinejoin="round"
                        onClick={() => {
                          if (loc.id === "or") jumpToChapter(1);
                          else if (["dl", "hr", "up"].includes(loc.id)) jumpToChapter(2);
                          else if (["ga", "ut"].includes(loc.id)) jumpToChapter(3);
                        }}
                        className={
                          isKnownHub
                            ? "cursor-pointer transition-[fill] duration-300"
                            : "transition-[fill] duration-300"
                        }
                      >
                        <title>{loc.name}</title>
                      </path>
                    );
                  })}

                  {/* Active glowing pin marker computed from exact state polygon center */}
                  {pinCoords[current.pinState] && (
                    <g transform={`translate(${pinCoords[current.pinState].x}, ${pinCoords[current.pinState].y})`}>
                      <circle r={20} fill={isDark ? "rgba(127,214,194,0.28)" : "rgba(29,93,66,0.22)"} />
                      <circle
                        r={8}
                        fill={isDark ? "#ffffff" : "#b4691e"}
                        stroke={isDark ? "#0c241b" : "#ffffff"}
                        strokeWidth={2.5}
                      />
                    </g>
                  )}
                </svg>
                <motion.div
                  aria-hidden="true"
                  style={{ height: shadowDepth }}
                  className="pointer-events-none mx-auto -mt-4 w-3/4 rounded-full bg-black/20 blur-xl"
                />
              </motion.div>

              {/* Floating Minimal Click-to-Reveal Preview Card (Desktop bottom-right) */}
              <AnimatePresence mode="wait">
                <motion.button
                  key={current.id}
                  type="button"
                  onClick={() => setDrawerItem(current.drawer)}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className={`mt-2 flex w-full max-w-[300px] items-center gap-3 rounded-2xl border p-2 text-left transition-colors lg:absolute lg:bottom-2 lg:right-0 lg:mt-0 ${
                    isDark
                      ? "border-white/20 bg-[#0d241c]/90 text-white backdrop-blur-md hover:bg-[#133328]"
                      : "border-hairline bg-white/95 text-ink shadow-[0_14px_36px_rgba(17,24,21,0.12)] backdrop-blur-md hover:bg-white"
                  }`}
                >
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    width={96}
                    height={72}
                    loading="eager"
                    decoding="async"
                    className="h-14 w-16 shrink-0 rounded-xl object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <p className={`text-[11px] font-semibold ${isDark ? "text-[#7fd6c2]" : "text-accent"}`}>
                      {current.statValue}
                    </p>
                    <p className="truncate text-[13px] font-semibold">
                      {current.label} · Tap for brief
                    </p>
                    <p className={`truncate text-[11px] ${isDark ? "text-white/65" : "text-ink-muted"}`}>
                      {current.statLabel}
                    </p>
                  </div>
                </motion.button>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Chapter Bar (matches Runwal minimal telemetry rail) */}
          <div
            className={`relative z-20 border-t transition-colors ${
              isDark ? "border-white/15 bg-[#091a14]/70 text-white" : "border-hairline bg-[#f4f1ea]/80 text-ink"
            } backdrop-blur-md`}
          >
            <motion.div
              style={{ scaleX: progressBarScale }}
              className={`h-[2px] w-full origin-left ${isDark ? "bg-[#7fd6c2]" : "bg-accent"}`}
            />
            <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
              <div className="no-scrollbar flex items-center gap-1 overflow-x-auto sm:gap-2">
                {CHAPTERS.map((ch, idx) => {
                  const active = idx === chapterIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:text-[12px] ${
                        active
                          ? isDark
                            ? "bg-[#7fd6c2] text-[#0c241b]"
                            : "bg-accent text-white"
                          : isDark
                          ? "text-white/70 hover:bg-white/10 hover:text-white"
                          : "text-ink-secondary hover:bg-raised hover:text-ink"
                      }`}
                    >
                      {ch.index} {ch.label}
                    </button>
                  );
                })}
              </div>

              <div className="hidden items-center gap-2 text-[11.5px] font-medium opacity-75 sm:flex">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{current.index} / 04 · Scroll</span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <DetailDrawer item={drawerItem} onClose={() => setDrawerItem(null)} />
    </>
  );
}
