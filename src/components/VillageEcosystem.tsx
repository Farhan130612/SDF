"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AnimatedStatValue } from "./MotionPrimitives";

type SectorPin = {
  id: string;
  num: string;
  label: string;
  stat: string;
  detail: string;
  href: string;
  x: string;
  y: string;
};

// Positioned directly over the sculpted 3D landmarks on village-ecosystem.webp (1152x864)
const SECTOR_PINS: SectorPin[] = [
  {
    id: "water",
    num: "1",
    label: "Water & WASH",
    stat: "600+",
    detail: "Community water resources restored",
    href: "/programs/water-and-sanitation",
    x: "50%",
    y: "48%",
  },
  {
    id: "health",
    num: "2",
    label: "Health",
    stat: "907",
    detail: "ASHA workers equipped with e-scooters in Odisha",
    href: "/programs/health",
    x: "69%",
    y: "31%",
  },
  {
    id: "education",
    num: "3",
    label: "Education",
    stat: "10",
    detail: "AVS Green Village districts strengthened",
    href: "/programs/education",
    x: "31%",
    y: "28%",
  },
  {
    id: "agriculture",
    num: "4",
    label: "Agriculture",
    stat: "35,000+",
    detail: "Farmers trained, including 60% women farmers",
    href: "/programs/agriculture",
    x: "39%",
    y: "63%",
  },
  {
    id: "gender",
    num: "5",
    label: "Gender",
    stat: "600 / yr",
    detail: "Women trained at Goa's 10-acre farm school",
    href: "/programs/gender",
    x: "55%",
    y: "27%",
  },
  {
    id: "livelihood",
    num: "6",
    label: "Livelihood",
    stat: "3,000",
    detail: "Tribal women in producer groups and craft collectives",
    href: "/programs/livelihood",
    x: "74%",
    y: "54%",
  },
  {
    id: "environment",
    num: "7",
    label: "Environment",
    stat: "17",
    detail: "Solar energy, climate and restoration programmes",
    href: "/programs/environment",
    x: "61%",
    y: "64%",
  },
  {
    id: "cbo",
    num: "8",
    label: "CBOs",
    stat: "200",
    detail: "Community producer organisations functionalised",
    href: "/programs/cbo",
    x: "27%",
    y: "51%",
  },
];

const METRICS = [
  { value: "2M+", label: "Lives Impacted", tone: "text-accent" },
  { value: "35,000+", label: "Farmers Trained (60% Women)", tone: "text-earth" },
  { value: "600+", label: "Water Resources Restored", tone: "text-water" },
  { value: "200", label: "Producer Organisations", tone: "text-accent" },
];

export function VillageEcosystem() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState("water");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle organic scroll-linked zoom on the circular 3D village ecosystem island
  const dioramaScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.04, 1.08]);
  const dioramaY = useTransform(scrollYProgress, [0, 1], [24, -18]);

  const current = SECTOR_PINS.find((p) => p.id === activeId) ?? SECTOR_PINS[0];

  return (
    <section
      ref={sectionRef}
      aria-label="SDF integrated village ecosystem"
      className="relative overflow-hidden bg-[#f3ede2] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Clean editorial heading + calm horizontal metrics strip (zero grid lines, zero neon) */}
        <div className="text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-earth">
            Integrated Rural Model
          </p>
          <h2 className="mx-auto mt-2 max-w-2xl font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.015em] text-ink sm:text-[44px]">
            Eight sectors woven into <em className="font-normal italic text-accent">one</em> living village
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-[1.6] text-ink-secondary">
            Tap any numbered point on the village diorama to see how water, health, learning, solar energy and livelihoods strengthen one another.
          </p>
        </div>

        {/* 4 Headline Metrics Strip */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-6 border-y border-hairline py-6 sm:grid-cols-4 sm:gap-4">
          {METRICS.map((m) => (
            <div key={m.label} className="text-center">
              <p className={`font-serif text-[32px] font-medium leading-none sm:text-[40px] ${m.tone}`}>
                <AnimatedStatValue value={m.value} />
              </p>
              <p className="mt-2 text-[12px] font-medium text-ink-secondary">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Circular 3D Village Diorama + Active Sector Card */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <motion.div
              style={{ scale: dioramaScale, y: dioramaY }}
              className="relative mx-auto aspect-[4/3] w-full max-w-[780px] will-change-transform"
            >
              <img
                src="/images/dioramas/village-ecosystem.webp"
                alt="3D circular miniature diorama of a sustainable Indian village centered around a restored stepwell pond"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
                className="diorama-blend h-full w-full select-none object-contain"
                draggable={false}
              />

              {SECTOR_PINS.map((pin) => {
                const active = pin.id === activeId;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setActiveId(pin.id)}
                    onMouseEnter={() => setActiveId(pin.id)}
                    aria-label={`Inspect ${pin.label}`}
                    aria-pressed={active}
                    style={{ left: pin.x, top: pin.y }}
                    className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[11.5px] font-bold shadow-[0_6px_16px_rgba(30,33,28,0.2)] transition-all duration-200 sm:h-8 sm:w-8 ${
                      active
                        ? "z-20 scale-120 border-white bg-earth text-white ring-4 ring-earth/25"
                        : "z-10 border-white/90 bg-accent text-[#faf7f2] hover:scale-110 hover:bg-earth"
                    }`}
                  >
                    {pin.num}
                  </button>
                );
              })}
            </motion.div>
          </div>

          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-hairline bg-card p-6 shadow-[0_14px_38px_rgba(30,33,28,0.07)] sm:p-8"
              >
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-earth">
                  0{current.num} · {current.label}
                </p>
                <p className="mt-2 font-serif text-[46px] font-medium leading-none text-accent tabular-nums">
                  {current.stat}
                </p>
                <p className="mt-3 text-[15px] leading-[1.6] text-ink-secondary">
                  {current.detail}
                </p>
                <Link
                  href={current.href}
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[13.5px] font-semibold text-[#faf7f2] transition-colors hover:bg-accent-hover"
                >
                  <span>Explore {current.label}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* Quick Sector Selector Pills for effortless tapping */}
            <div className="mt-5 flex flex-wrap gap-2">
              {SECTOR_PINS.map((pin) => {
                const active = pin.id === activeId;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setActiveId(pin.id)}
                    className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                      active
                        ? "border-accent bg-accent text-[#faf7f2]"
                        : "border-hairline bg-white/75 text-ink-secondary hover:bg-white hover:text-ink"
                    }`}
                  >
                    {pin.num}. {pin.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
