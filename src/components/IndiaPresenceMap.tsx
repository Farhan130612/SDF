"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Droplets,
  Map,
  MapPin,
  Sprout,
  Users,
} from "lucide-react";
import type { FieldRegion, ImpactMetric } from "@/lib/content";
import { AnimatedStatValue } from "./MotionPrimitives";

const PIN_COORDS: Record<string, { x: number; y: number }> = {
  uttarakhand: { x: 150, y: 78 },
  delhi: { x: 126, y: 102 },
  "uttar-pradesh": { x: 175, y: 126 },
  odisha: { x: 214, y: 205 },
  goa: { x: 96, y: 256 },
};

const METRIC_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  states: Map,
  districts: MapPin,
  lives: Users,
  pos: Building2,
  water: Droplets,
  farmers: Sprout,
};

export function IndiaPresenceMap({
  regions,
  metrics,
}: {
  regions: FieldRegion[];
  metrics: ImpactMetric[];
}) {
  const [activeId, setActiveId] = useState(regions[0]?.id ?? "odisha");
  const activeRegion = regions.find((r) => r.id === activeId) ?? regions[0];
  const visibleMetrics = metrics.filter((m) => m.enabled);

  return (
    <div className="space-y-10">
      <div className="text-center">
        <p className="text-[13px] font-semibold text-accent">
          Footprint &amp; Impact
        </p>
        <h2 className="mt-1 font-serif text-[32px] font-medium text-ink sm:text-[40px]">
          Our Presence
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[15px] text-ink-secondary">
          Select a highlighted state pin to inspect verified SDF programmes on the ground.
        </p>
      </div>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Stylized Interactive Map Card */}
        <div className="rounded-3xl bg-[#3e561c] p-6 text-white shadow-[0_16px_44px_rgba(62,86,28,0.22)] lg:col-span-6">
          <div className="flex flex-wrap gap-1.5 pb-4">
            {regions.map((reg) => {
              const active = reg.id === activeRegion.id;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => setActiveId(reg.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                    active
                      ? "bg-[#e5efb9] text-[#1c2018]"
                      : "bg-white/10 text-white/85 hover:bg-white/20"
                  }`}
                >
                  {reg.region}
                </button>
              );
            })}
          </div>

          <div className="relative mx-auto max-w-[340px]">
            <svg
              viewBox="0 0 320 360"
              className="h-auto w-full"
              role="img"
              aria-label="Stylized map of SDF regional field hubs across India"
            >
              {/* Clean simplified silhouette of India */}
              <path
                d="M126 16 L154 22 L166 44 L152 62 L176 80 L196 108 L236 122 L272 114 L296 132 L274 156 L246 150 L236 178 L230 206 L196 244 L168 272 L148 320 L134 344 L118 320 L102 276 L88 238 L72 204 L42 182 L40 156 L68 144 L54 114 L82 88 L104 66 L108 38 Z"
                fill="rgba(255,255,255,0.12)"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {regions.map((reg) => {
                const pos = PIN_COORDS[reg.id] ?? { x: 150, y: 150 };
                const active = reg.id === activeRegion.id;
                return (
                  <g
                    key={reg.id}
                    onClick={() => setActiveId(reg.id)}
                    className="cursor-pointer"
                  >
                    {active && (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={15}
                        fill="rgba(229, 239, 185, 0.25)"
                      />
                    )}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={active ? 7 : 5}
                      fill={active ? "#e5efb9" : "#ffffff"}
                      stroke="#2a3b12"
                      strokeWidth="2"
                    />
                    <text
                      x={pos.x + 10}
                      y={pos.y + 4}
                      fontSize="11"
                      fontWeight={active ? "700" : "500"}
                      fill={active ? "#e5efb9" : "rgba(255,255,255,0.85)"}
                    >
                      {reg.region}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegion.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="mt-4 rounded-2xl border border-white/15 bg-black/20 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-[#e5efb9]">
                  {activeRegion.region} · {activeRegion.focus}
                </p>
                <span className="text-[12px] font-bold text-white tabular-nums">
                  {activeRegion.statValue}
                </span>
              </div>
              <p className="mt-1.5 text-[14px] font-medium leading-snug text-white">
                {activeRegion.headline}
              </p>
              <Link
                href={`/programs/${activeRegion.programSlug}`}
                className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#e5efb9] hover:underline"
              >
                <span>{activeRegion.programLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Impact Snapshot Card Grid (Clean SVG icons, zero emojis) */}
        <div className="rounded-3xl border border-hairline bg-card p-6 shadow-[0_10px_32px_rgba(28,32,24,0.05)] sm:p-8 lg:col-span-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-hairline">
            <Map className="h-5 w-5 text-accent" strokeWidth={1.75} />
            <h3 className="font-serif text-[22px] font-medium text-ink">
              Impact Snapshot
            </h3>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {visibleMetrics.map((metric) => {
              const Icon = METRIC_ICONS[metric.id] ?? Users;
              return (
                <div
                  key={metric.id}
                  className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors duration-150 ${
                    metric.highlight
                      ? "border-accent/35 bg-accent-tint"
                      : "border-hairline bg-page hover:border-accent/30"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      metric.highlight
                        ? "bg-accent text-white"
                        : "bg-card text-accent border border-hairline"
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-[26px] font-medium leading-none text-ink">
                      <AnimatedStatValue value={metric.value} />
                    </p>
                    <p className="mt-1 text-[12.5px] leading-snug text-ink-secondary">
                      {metric.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
