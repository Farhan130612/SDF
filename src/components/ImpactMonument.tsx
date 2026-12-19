"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AnimatedStatValue } from "./MotionPrimitives";

const PILLARS = [
  { id: "health", label: "Health", stat: "907", detail: "ASHA workers equipped in Odisha", href: "/programs/health" },
  { id: "agriculture", label: "Agriculture", stat: "35,000+", detail: "Farmers trained (60% women)", href: "/programs/agriculture" },
  { id: "education", label: "Education", stat: "10", detail: "AVS Green Village districts", href: "/programs/education" },
  { id: "livelihood", label: "Livelihood", stat: "3,000", detail: "Tribal women in producer groups", href: "/programs/livelihood" },
  { id: "gender", label: "Gender", stat: "600 / yr", detail: "Women trained at Goa farm school", href: "/programs/gender" },
  { id: "environment", label: "Environment", stat: "17", detail: "Climate & restoration programmes", href: "/programs/environment" },
  { id: "cbo", label: "CBOs", stat: "200", detail: "Producer organisations functionalised", href: "/programs/cbo" },
  { id: "water", label: "Water & WASH", stat: "600+", detail: "Water resources restored", href: "/programs/water-and-sanitation" },
];

export function ImpactMonument() {
  const [activeIdx, setActiveIdx] = useState(1);
  const current = PILLARS[activeIdx];

  return (
    <section
      aria-label="Interactive SDF Impact Monument"
      className="relative overflow-hidden bg-[#0c2019] py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #7fd6c2 1px, transparent 1px), linear-gradient(to bottom, #7fd6c2 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left 2 Monumental Figures */}
          <div className="space-y-10 lg:col-span-4">
            <div className="border-b border-white/15 pb-8">
              <p className="font-serif text-[52px] font-medium leading-none text-white sm:text-[64px]">
                <AnimatedStatValue value="2M+" />
              </p>
              <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#7fd6c2]">
                Lives Impacted
              </p>
            </div>
            <div>
              <p className="font-serif text-[52px] font-medium leading-none text-white/90 sm:text-[64px]">
                <AnimatedStatValue value="35,000+" />
              </p>
              <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#d7a64c]">
                Farmers Trained (60% Women)
              </p>
            </div>
          </div>

          {/* Center: Interactive 8-Layer Isometric Pillar Monument */}
          <div className="flex flex-col items-center lg:col-span-4">
            <svg
              viewBox="0 0 260 320"
              className="h-auto w-full max-w-[260px]"
              role="img"
              aria-label="Interactive eight-layer monument representing SDF programme areas"
            >
              {PILLARS.map((p, idx) => {
                const reverse = PILLARS.length - 1 - idx;
                const y = 34 + reverse * 30;
                const active = idx === activeIdx;
                return (
                  <g
                    key={p.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${p.label}: ${p.stat} ${p.detail}`}
                    aria-pressed={active}
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIdx(idx);
                      }
                    }}
                    className="cursor-pointer outline-none focus-visible:opacity-90"
                  >
                    <polygon
                      points={`130,${y} 220,${y + 26} 130,${y + 52} 40,${y + 26}`}
                      fill={active ? "#7fd6c2" : "rgba(255,255,255,0.06)"}
                      stroke={active ? "#ffffff" : "rgba(127,214,194,0.4)"}
                      strokeWidth={active ? 1.8 : 1}
                      className="transition-[fill,stroke] duration-200"
                    />
                    <polygon
                      points={`40,${y + 26} 130,${y + 52} 130,${y + 66} 40,${y + 40}`}
                      fill={active ? "#2d8a73" : "rgba(255,255,255,0.03)"}
                      stroke={active ? "rgba(255,255,255,0.5)" : "rgba(127,214,194,0.22)"}
                      strokeWidth="0.8"
                    />
                    <polygon
                      points={`220,${y + 26} 130,${y + 52} 130,${y + 66} 220,${y + 40}`}
                      fill={active ? "#1f6a58" : "rgba(0,0,0,0.22)"}
                      stroke={active ? "rgba(255,255,255,0.4)" : "rgba(127,214,194,0.18)"}
                      strokeWidth="0.8"
                    />
                  </g>
                );
              })}
            </svg>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-4 w-full max-w-xs rounded-2xl border border-white/15 bg-white/8 p-4 text-center backdrop-blur-sm"
              >
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#7fd6c2]">
                  {current.label}
                </p>
                <p className="mt-1 font-serif text-[26px] font-medium text-white tabular-nums">
                  {current.stat}
                </p>
                <p className="mt-1 text-[13px] text-white/78">{current.detail}</p>
                <Link
                  href={current.href}
                  className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#7fd6c2] hover:underline"
                >
                  <span>Open {current.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 2 Monumental Figures */}
          <div className="space-y-10 lg:col-span-4 lg:text-right">
            <div className="border-b border-white/15 pb-8">
              <p className="font-serif text-[52px] font-medium leading-none text-white sm:text-[64px]">
                <AnimatedStatValue value="600+" />
              </p>
              <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#7fd6c2]">
                Water Resources Restored
              </p>
            </div>
            <div>
              <p className="font-serif text-[52px] font-medium leading-none text-white/90 sm:text-[64px]">
                <AnimatedStatValue value="200" />
              </p>
              <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#d7a64c]">
                Producer Organisations
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
