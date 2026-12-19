"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import indiaMap from "@svg-maps/india";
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

const REGION_TO_STATE_ID: Record<string, string> = {
  odisha: "or",
  goa: "ga",
  delhi: "dl",
  uttarakhand: "ut",
  "uttar-pradesh": "up",
  haryana: "hr",
};

const STATE_ID_TO_REGION: Record<string, string> = Object.fromEntries(
  Object.entries(REGION_TO_STATE_ID).map(([k, v]) => [v, k])
);

const METRIC_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  states: Map,
  districts: MapPin,
  lives: Users,
  pos: Building2,
  water: Droplets,
  farmers: Sprout,
};

type PinPos = { x: number; y: number };

export function IndiaPresenceMap({
  regions,
  metrics,
}: {
  regions: FieldRegion[];
  metrics: ImpactMetric[];
}) {
  const [activeId, setActiveId] = useState(regions[0]?.id ?? "odisha");
  const [pinCoords, setPinCoords] = useState<Record<string, PinPos>>({});
  const svgRef = useRef<SVGSVGElement>(null);

  const activeRegion = regions.find((r) => r.id === activeId) ?? regions[0];
  const activeStateCode = REGION_TO_STATE_ID[activeRegion.id] ?? "or";
  const visibleMetrics = metrics.filter((m) => m.enabled);

  // Dynamically compute accurate geometric centers from real @svg-maps/india state polygons
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const coords: Record<string, PinPos> = {};
    for (const [regionId, stateCode] of Object.entries(REGION_TO_STATE_ID)) {
      const pathEl = svg.querySelector<SVGPathElement>(`path[data-state-id="${stateCode}"]`);
      if (pathEl) {
        const bbox = pathEl.getBBox();
        coords[regionId] = {
          x: bbox.x + bbox.width / 2,
          y: bbox.y + bbox.height / 2,
        };
      }
    }
    setPinCoords(coords);
  }, []);

  return (
    <div className="space-y-10">
      <div className="text-center">
        <p className="text-[13px] font-semibold text-accent">
          Footprint &amp; Impact
        </p>
        <h2 className="mt-1 font-serif text-[32px] font-medium text-ink sm:text-[40px]">
          Our Presence Across India
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[15px] text-ink-secondary">
          Select a highlighted state on the map or tabs below to explore SDF&apos;s programmes on the ground.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Accurate Geographic India Map Card */}
        <div className="flex flex-col justify-between rounded-3xl bg-accent-dark p-5 text-white shadow-[0_18px_48px_rgba(16,47,36,0.22)] sm:p-7 lg:col-span-6">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-3">
            {regions.map((reg) => {
              const active = reg.id === activeRegion.id;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => setActiveId(reg.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                    active
                      ? "bg-[#7fd6c2] text-[#0c241b]"
                      : "bg-white/10 text-white/85 hover:bg-white/20"
                  }`}
                >
                  {reg.region}
                </button>
              );
            })}
          </div>

          <div className="relative mx-auto my-2 w-full max-w-[360px]">
            <svg
              ref={svgRef}
              viewBox={indiaMap.viewBox}
              className="h-auto w-full"
              role="img"
              aria-label="Accurate vector map of India highlighting SDF active states"
            >
              {indiaMap.locations.map((loc) => {
                const regionKey = STATE_ID_TO_REGION[loc.id];
                const isActive = loc.id === activeStateCode;
                const isOperational = Boolean(regionKey);

                return (
                  <path
                    key={loc.id}
                    d={loc.path}
                    data-state-id={loc.id}
                    onClick={() => {
                      if (regionKey) setActiveId(regionKey);
                    }}
                    fill={
                      isActive
                        ? "#7fd6c2"
                        : isOperational
                        ? "#3b8a6b"
                        : "rgba(255,255,255,0.12)"
                    }
                    stroke={isActive ? "#ffffff" : "rgba(255,255,255,0.34)"}
                    strokeWidth={isActive ? 1.8 : 0.7}
                    strokeLinejoin="round"
                    className={
                      isOperational
                        ? "cursor-pointer transition-[fill,stroke] duration-200 hover:fill-[#5eb694]"
                        : "transition-[fill] duration-200"
                    }
                  >
                    <title>{loc.name}</title>
                  </path>
                );
              })}

              {/* Accurate pins plotted dynamically from real state polygon centers */}
              {regions.map((reg) => {
                const pos = pinCoords[reg.id];
                if (!pos) return null;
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
                        r={16}
                        fill="rgba(127,214,194,0.32)"
                      />
                    )}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={active ? 7 : 5}
                      fill={active ? "#ffffff" : "#9de6cc"}
                      stroke="#0e2a20"
                      strokeWidth="2.2"
                    />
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
              className="mt-2 rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold text-[#7fd6c2]">
                  {activeRegion.region} · {activeRegion.focus}
                </p>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[12px] font-semibold text-white tabular-nums">
                  {activeRegion.statValue}
                </span>
              </div>
              <p className="mt-1.5 text-[14.5px] font-medium leading-snug text-white">
                {activeRegion.headline}
              </p>
              <Link
                href={`/programs/${activeRegion.programSlug}`}
                className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#9de6cc] hover:underline"
              >
                <span>{activeRegion.programLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Impact Snapshot Card Grid */}
        <div className="flex flex-col justify-between rounded-3xl border border-hairline bg-card p-6 shadow-[0_12px_36px_rgba(17,24,21,0.05)] sm:p-8 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2.5 border-b border-hairline pb-4">
              <Map className="h-5 w-5 text-accent" strokeWidth={1.75} />
              <h3 className="font-serif text-[24px] font-medium text-ink">
                Impact Snapshot
              </h3>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        metric.highlight
                          ? "bg-accent text-white"
                          : "border border-hairline bg-card text-accent"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif text-[28px] font-medium leading-none text-ink">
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

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5 text-[13px]">
            <span className="text-ink-secondary">
              Grounded in women-led self-help groups and community institutions.
            </span>
            <Link
              href="/partner-with-us"
              className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-hover"
            >
              <span>Partner with SDF</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
