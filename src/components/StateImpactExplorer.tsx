"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import indiaMap from "@svg-maps/india";
import { ArrowRight, Building2, CheckCircle2, Layers, MapPin, Users } from "lucide-react";

type RegionKey = "all" | "north" | "east" | "west";

type StateEntry = {
  code: string;
  name: string;
  region: Exclude<RegionKey, "all">;
  regionLabel: string;
  districts: number;
  blocks: number;
  villages: number;
  majorProjects: number;
  completedProjects: number;
  livesImpacted?: string;
  highlight: string;
  href: string;
  hrefLabel: string;
};

// All verified active states from the client recording (Recording 2026-12-19 160005.mp4) and 01_SDF_CONTENT.md
const ACTIVE_STATES: StateEntry[] = [
  // North Region (7 states & UTs)
  {
    code: "jk",
    name: "Jammu & Kashmir",
    region: "north",
    regionLabel: "North Region",
    districts: 3,
    blocks: 1,
    villages: 1,
    majorProjects: 1,
    completedProjects: 1,
    livesImpacted: "100k+",
    highlight: "Community development, rural outreach and local resilience across 3 districts.",
    href: "/programs",
    hrefLabel: "Explore Programmes",
  },
  {
    code: "hr",
    name: "Haryana",
    region: "north",
    regionLabel: "North Region",
    districts: 4,
    blocks: 0,
    villages: 0,
    majorProjects: 2,
    completedProjects: 2,
    livesImpacted: "400k+",
    highlight: "Youth skilling centres and women's SHGs in Gurgaon and Mewat (Nuh).",
    href: "/programs/livelihood",
    hrefLabel: "Explore Livelihood",
  },
  {
    code: "up",
    name: "Uttar Pradesh",
    region: "north",
    regionLabel: "North Region",
    districts: 4,
    blocks: 0,
    villages: 0,
    majorProjects: 2,
    completedProjects: 2,
    highlight: "Farmer training, organic workshops and women's tractor driving in Mirzapur & Bulandshahr.",
    href: "/programs/gender",
    hrefLabel: "Explore Gender & Training",
  },
  {
    code: "dl",
    name: "Delhi (NCT)",
    region: "north",
    regionLabel: "North Region",
    districts: 1,
    blocks: 0,
    villages: 0,
    majorProjects: 2,
    completedProjects: 2,
    highlight: "SDF Headquarters in Dwarka. Nutritional Week reaching 1,250+ mothers & children and inclusive skilling.",
    href: "/programs/health",
    hrefLabel: "Explore Health",
  },
  {
    code: "ut",
    name: "Uttarakhand",
    region: "north",
    regionLabel: "North Region",
    districts: 0,
    blocks: 0,
    villages: 0,
    majorProjects: 1,
    completedProjects: 1,
    highlight: "Solar streetlights, irrigation pumps, cold storage and Uttarkashi craft market linkages.",
    href: "/programs/environment",
    hrefLabel: "Explore Environment",
  },
  {
    code: "pb",
    name: "Punjab",
    region: "north",
    regionLabel: "North Region",
    districts: 0,
    blocks: 0,
    villages: 0,
    majorProjects: 0,
    completedProjects: 0,
    highlight: "Part of SDF's northern outreach network supporting agriculture awareness and capacity building.",
    href: "/programs/agriculture",
    hrefLabel: "Explore Agriculture",
  },
  {
    code: "hp",
    name: "Himachal Pradesh",
    region: "north",
    regionLabel: "North Region",
    districts: 0,
    blocks: 0,
    villages: 0,
    majorProjects: 0,
    completedProjects: 0,
    highlight: "Northern hill outreach aligned with climate-resilient rural livelihoods and education.",
    href: "/programs",
    hrefLabel: "Explore Programmes",
  },
  // East & Northeast (5 states)
  {
    code: "or",
    name: "Odisha",
    region: "east",
    regionLabel: "East & Northeast",
    districts: 4,
    blocks: 0,
    villages: 0,
    majorProjects: 3,
    completedProjects: 3,
    highlight: "Hirakud cage fisheries (1,000+ families), 907 ASHA e-scooters and Jharsuguda & Sambalpur crafts.",
    href: "/programs/agriculture",
    hrefLabel: "Explore Odisha Work",
  },
  {
    code: "br",
    name: "Bihar",
    region: "east",
    regionLabel: "East & Northeast",
    districts: 2,
    blocks: 0,
    villages: 0,
    majorProjects: 2,
    completedProjects: 2,
    highlight: "Grassroots community institution building across 2 districts with 2 major delivered projects.",
    href: "/programs/cbo",
    hrefLabel: "Explore CBOs",
  },
  {
    code: "jh",
    name: "Jharkhand",
    region: "east",
    regionLabel: "East & Northeast",
    districts: 2,
    blocks: 0,
    villages: 0,
    majorProjects: 2,
    completedProjects: 2,
    highlight: "Tribal women livelihoods, SHG strengthening and community programmes across 2 districts.",
    href: "/programs/livelihood",
    hrefLabel: "Explore Livelihood",
  },
  {
    code: "wb",
    name: "West Bengal",
    region: "east",
    regionLabel: "East & Northeast",
    districts: 2,
    blocks: 0,
    villages: 0,
    majorProjects: 1,
    completedProjects: 1,
    highlight: "Active interventions across 2 districts supporting sustainable community development.",
    href: "/programs",
    hrefLabel: "Explore Programmes",
  },
  {
    code: "as",
    name: "Assam",
    region: "east",
    regionLabel: "East & Northeast",
    districts: 0,
    blocks: 0,
    villages: 0,
    majorProjects: 1,
    completedProjects: 1,
    highlight: "Northeastern engagement strengthening resilient rural enterprises and awareness.",
    href: "/programs",
    hrefLabel: "Explore Programmes",
  },
  // West & Central (5 states)
  {
    code: "mh",
    name: "Maharashtra",
    region: "west",
    regionLabel: "West & Central",
    districts: 5,
    blocks: 1,
    villages: 1,
    majorProjects: 8,
    completedProjects: 2,
    highlight: "SDF's highest active project count (8 major projects across 5 districts).",
    href: "/programs/water-and-sanitation",
    hrefLabel: "Explore Water & WASH",
  },
  {
    code: "mp",
    name: "Madhya Pradesh",
    region: "west",
    regionLabel: "West & Central",
    districts: 4,
    blocks: 0,
    villages: 0,
    majorProjects: 3,
    completedProjects: 3,
    highlight: "Integrated rural livelihoods and agriculture programmes across 4 districts.",
    href: "/programs/agriculture",
    hrefLabel: "Explore Agriculture",
  },
  {
    code: "rj",
    name: "Rajasthan",
    region: "west",
    regionLabel: "West & Central",
    districts: 0,
    blocks: 0,
    villages: 0,
    majorProjects: 1,
    completedProjects: 1,
    highlight: "Water conservation and dryland livelihood resilience initiative.",
    href: "/programs/water-and-sanitation",
    hrefLabel: "Explore Water & WASH",
  },
  {
    code: "gj",
    name: "Gujarat",
    region: "west",
    regionLabel: "West & Central",
    districts: 0,
    blocks: 0,
    villages: 0,
    majorProjects: 1,
    completedProjects: 1,
    highlight: "Completed major rural development project strengthening local communities.",
    href: "/programs",
    hrefLabel: "Explore Programmes",
  },
  {
    code: "ga",
    name: "Goa",
    region: "west",
    regionLabel: "West & Central",
    districts: 1,
    blocks: 0,
    villages: 0,
    majorProjects: 1,
    completedProjects: 0,
    highlight: "Farm to Future: 10-acre modern farm school training 600 women farmers annually.",
    href: "/programs/agriculture",
    hrefLabel: "Explore Goa Farm School",
  },
];

const REGION_TABS: { id: RegionKey; label: string }[] = [
  { id: "all", label: "All Regions" },
  { id: "north", label: "North (7)" },
  { id: "east", label: "East & NE (5)" },
  { id: "west", label: "West & Central (5)" },
];

const BY_CODE = new Map(ACTIVE_STATES.map((s) => [s.code, s]));

export function StateImpactExplorer() {
  const [regionFilter, setRegionFilter] = useState<RegionKey>("all");
  const [selectedCode, setSelectedCode] = useState("hr");
  const [pinCoords, setPinCoords] = useState<Record<string, { x: number; y: number }>>({});
  const svgRef = useRef<SVGSVGElement>(null);

  const visibleStates =
    regionFilter === "all"
      ? ACTIVE_STATES
      : ACTIVE_STATES.filter((s) => s.region === regionFilter);

  const current = BY_CODE.get(selectedCode) ?? ACTIVE_STATES[0];

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const coords: Record<string, { x: number; y: number }> = {};
    for (const st of ACTIVE_STATES) {
      const pathEl = svg.querySelector<SVGPathElement>(`path[data-state-id="${st.code}"]`);
      if (pathEl) {
        const bb = pathEl.getBBox();
        coords[st.code] = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 };
      }
    }
    setPinCoords(coords);
  }, []);

  function selectRegion(r: RegionKey) {
    setRegionFilter(r);
    if (r !== "all") {
      const first = ACTIVE_STATES.find((s) => s.region === r);
      if (first) setSelectedCode(first.code);
    }
  }

  return (
    <section
      aria-label="State-by-state Impact Snapshot across India"
      className="border-t border-hairline bg-page py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-earth">
              State-by-State Impact
            </p>
            <h2 className="mt-1.5 font-serif text-[30px] font-medium leading-[1.14] text-ink sm:text-[40px]">
              Across North, East, West &amp; Central India
            </h2>
            <p className="mt-2 text-[15px] text-ink-secondary">
              Select any active state on the map or choose a region below to view districts operated, projects and community impact.
            </p>
          </div>

          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
            {REGION_TABS.map((tab) => {
              const active = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectRegion(tab.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors ${
                    active
                      ? "bg-accent text-[#faf7f2]"
                      : "border border-hairline bg-card text-ink-secondary hover:bg-raised hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Map of All India (Warm Earthy Editorial Palette with 3D Lift-Up State Animation) */}
          <div className="flex flex-col justify-between rounded-3xl border border-hairline bg-[#f3ede2] p-6 sm:p-9 lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[390px] pt-3">
              <svg
                ref={svgRef}
                viewBox={indiaMap.viewBox}
                role="img"
                aria-label="Interactive map of India showing all SDF active states"
                className="h-auto w-full overflow-visible"
              >
                {/* Base map layer (selected state leaves a subtle recessed socket underneath) */}
                {indiaMap.locations.map((loc) => {
                  const st = BY_CODE.get(loc.id);
                  const isSelected = loc.id === selectedCode;
                  const inFilter = st && (regionFilter === "all" || st.region === regionFilter);

                  const fill = isSelected
                    ? "#cfc5b3"
                    : inFilter
                    ? "#2e6547"
                    : st
                    ? "#b8c7b8"
                    : "#e4ddd0";

                  return (
                    <path
                      key={loc.id}
                      d={loc.path}
                      data-state-id={loc.id}
                      fill={fill}
                      stroke="#faf7f2"
                      strokeWidth={isSelected ? 1.1 : 0.85}
                      strokeLinejoin="round"
                      onClick={() => {
                        if (st) setSelectedCode(st.code);
                      }}
                      className={
                        st
                          ? "cursor-pointer touch-manipulation transition-[fill] duration-200 hover:fill-[#3d7c59]"
                          : "transition-[fill] duration-200"
                      }
                    >
                      <title>{loc.name}</title>
                    </path>
                  );
                })}

                {/* Soft recessed drop shadow in the socket when the selected state lifts up */}
                {(() => {
                  const selLoc = indiaMap.locations.find((l) => l.id === selectedCode);
                  if (!selLoc) return null;
                  return (
                    <motion.path
                      key={`shadow-${selectedCode}`}
                      d={selLoc.path}
                      fill="#1e211c"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.24 }}
                      transition={{ duration: 0.28 }}
                      transform="translate(0, 6)"
                      className="pointer-events-none"
                    />
                  );
                })()}

                {/* Always-on-top 3D extruded hovering state layer (nested translate guarantees exact centering on Android, iOS & Windows) */}
                {(() => {
                  const selLoc = indiaMap.locations.find((l) => l.id === selectedCode);
                  const pos = pinCoords[selectedCode];
                  if (!selLoc) return null;

                  if (!pos) {
                    return (
                      <path
                        d={selLoc.path}
                        fill="#c26d2d"
                        stroke="#faf7f2"
                        strokeWidth={2}
                        strokeLinejoin="round"
                        className="pointer-events-none"
                      />
                    );
                  }

                  return (
                    <g transform={`translate(${pos.x}, ${pos.y})`} className="pointer-events-none">
                      <motion.g
                        key={`lift-${selectedCode}`}
                        initial={{ y: 0, scale: 1 }}
                        animate={{ y: -20, scale: 1.09 }}
                        transition={{
                          type: "spring",
                          stiffness: 250,
                          damping: 18,
                          mass: 0.72,
                        }}
                      >
                        <g transform={`translate(${-pos.x}, ${-pos.y})`}>
                          {/* Extruded 3D side-wall thickness */}
                          <path
                            d={selLoc.path}
                            fill="#6e3611"
                            stroke="#6e3611"
                            strokeWidth={0.8}
                            strokeLinejoin="round"
                            transform="translate(0, 12)"
                          />
                          <path
                            d={selLoc.path}
                            fill="#9c4f1d"
                            stroke="#9c4f1d"
                            strokeWidth={0.6}
                            strokeLinejoin="round"
                            transform="translate(0, 6)"
                          />
                          {/* Crisp hovering top face */}
                          <path
                            d={selLoc.path}
                            fill="#c26d2d"
                            stroke="#faf7f2"
                            strokeWidth={2.2}
                            strokeLinejoin="round"
                          />
                          {/* Glowing pin marker riding on top of the hovering state */}
                          <g transform={`translate(${pos.x}, ${pos.y})`}>
                            <circle r={14} fill="rgba(250,247,242,0.28)" />
                            <circle r={5.5} fill="#faf7f2" stroke="#1e211c" strokeWidth={2} />
                          </g>
                        </g>
                      </motion.g>
                    </g>
                  );
                })()}
              </svg>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-[12px] text-ink-secondary">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-earth" />
                <span>Selected</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2e6547]" />
                <span>Active SDF State</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e4ddd0] ring-1 ring-ink/10" />
                <span>Expansion Region</span>
              </span>
            </div>
          </div>

          {/* Right: State Selector Chips + Live Impact Snapshot Panel */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="rounded-3xl border border-hairline bg-card p-5 shadow-[0_12px_34px_rgba(30,33,28,0.05)] sm:p-7">
              <p className="mb-3 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                Quick State Selector ({visibleStates.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {visibleStates.map((st) => {
                  const active = st.code === selectedCode;
                  return (
                    <button
                      key={st.code}
                      type="button"
                      onClick={() => setSelectedCode(st.code)}
                      className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
                        active
                          ? "bg-earth text-white shadow-sm"
                          : "border border-hairline bg-page text-ink-secondary hover:bg-raised hover:text-ink"
                      }`}
                    >
                      {st.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col justify-between rounded-3xl border border-earth/25 bg-card p-6 text-ink shadow-[0_14px_38px_rgba(30,33,28,0.07)] sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-earth">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>{current.regionLabel}</span>
                      </p>
                      <h3 className="mt-1 font-serif text-[30px] font-medium leading-tight text-ink sm:text-[34px]">
                        {current.name}
                      </h3>
                    </div>

                    {current.livesImpacted && (
                      <div className="rounded-2xl border border-earth/25 bg-earth-tint px-4 py-2 text-right">
                        <p className="font-serif text-[26px] font-medium leading-none text-earth tabular-nums">
                          {current.livesImpacted}
                        </p>
                        <p className="mt-1 text-[10.5px] font-medium uppercase tracking-[0.06em] text-ink-secondary">
                          Lives Impacted
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-[14.5px] leading-[1.6] text-ink-secondary">
                    {current.highlight}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      { icon: Building2, val: current.districts, label: "Districts" },
                      { icon: Layers, val: current.blocks, label: "Blocks" },
                      { icon: Users, val: current.villages, label: "Villages" },
                      { icon: MapPin, val: current.majorProjects, label: "Major Projects" },
                      { icon: CheckCircle2, val: current.completedProjects, label: "Completed" },
                    ].map(({ icon: Icon, val, label }) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-hairline bg-[#f6f1e8] px-3.5 py-3"
                      >
                        <div className="flex items-center gap-1.5 text-accent">
                          <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span className="text-[11px] font-medium text-ink-secondary">{label}</span>
                        </div>
                        <p className="mt-1 font-serif text-[24px] font-medium leading-none text-ink tabular-nums">
                          {val}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-hairline pt-4">
                  <Link
                    href={current.href}
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>{current.hrefLabel}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
