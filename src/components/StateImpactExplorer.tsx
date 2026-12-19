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
      className="border-t border-hairline bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
              State-by-State Impact
            </p>
            <h2 className="mt-1.5 font-serif text-[30px] font-medium leading-[1.15] text-ink sm:text-[38px]">
              Across North, East, West &amp; Central India
            </h2>
            <p className="mt-2 text-[15px] text-ink-secondary">
              Select any active state on the map or below to view districts operated, projects and community impact.
            </p>
          </div>

          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
            {REGION_TABS.map((tab) => {
              const active = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectRegion(tab.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
                    active
                      ? "bg-ink text-white"
                      : "bg-raised text-ink-secondary hover:bg-[#e7ecea] hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Interactive Map of All India (SDF Logo Leaf-Green & Water-Cerulean Palette + 3D Lift Animation) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dce6d5] bg-[#f4f7f2] p-6 sm:p-9 lg:col-span-6">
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
                    ? "#d2dbce"
                    : inFilter
                    ? "#568c3a"
                    : st
                    ? "#c7d9bc"
                    : "#e4eae0";

                  return (
                    <path
                      key={loc.id}
                      d={loc.path}
                      data-state-id={loc.id}
                      fill={fill}
                      stroke="#ffffff"
                      strokeWidth={isSelected ? 1.1 : 0.85}
                      strokeLinejoin="round"
                      onClick={() => {
                        if (st) setSelectedCode(st.code);
                      }}
                      className={
                        st
                          ? "cursor-pointer touch-manipulation transition-[fill] duration-200 hover:fill-[#2993bd]"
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
                      fill="#142617"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.2 }}
                      transition={{ duration: 0.28 }}
                      transform="translate(0, 6)"
                      className="pointer-events-none"
                    />
                  );
                })()}

                {/* Always-on-top 3D extruded hovering state layer in logo water-drop cerulean */}
                {(() => {
                  const selLoc = indiaMap.locations.find((l) => l.id === selectedCode);
                  const pos = pinCoords[selectedCode];
                  if (!selLoc) return null;

                  if (!pos) {
                    return (
                      <path
                        d={selLoc.path}
                        fill="#0384b0"
                        stroke="#ffffff"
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
                          {/* Extruded 3D side-wall thickness in deep logo cerulean */}
                          <path
                            d={selLoc.path}
                            fill="#024d68"
                            stroke="#024d68"
                            strokeWidth={0.8}
                            strokeLinejoin="round"
                            transform="translate(0, 12)"
                          />
                          <path
                            d={selLoc.path}
                            fill="#026a8e"
                            stroke="#026a8e"
                            strokeWidth={0.6}
                            strokeLinejoin="round"
                            transform="translate(0, 6)"
                          />
                          {/* Crisp hovering top face */}
                          <path
                            d={selLoc.path}
                            fill="#0384b0"
                            stroke="#ffffff"
                            strokeWidth={2.2}
                            strokeLinejoin="round"
                          />
                          {/* Pin marker riding on top of the hovering state */}
                          <g transform={`translate(${pos.x}, ${pos.y})`}>
                            <circle r={14} fill="rgba(255,255,255,0.3)" />
                            <circle r={5.5} fill="#ffffff" stroke="#024d68" strokeWidth={2} />
                          </g>
                        </g>
                      </motion.g>
                    </g>
                  );
                })()}
              </svg>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-[12px] text-ink-secondary">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0384b0]" />
                <span>Selected</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#568c3a]" />
                <span>Active SDF State</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e4eae0] ring-1 ring-ink/10" />
                <span>Expansion Region</span>
              </span>
            </div>
          </div>

          {/* Right: Clean Unboxed State Selector + Highlighted Light-Theme Analysis Card */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div>
              <p className="mb-3 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                States ({visibleStates.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {visibleStates.map((st) => {
                  const active = st.code === selectedCode;
                  return (
                    <button
                      key={st.code}
                      type="button"
                      onClick={() => setSelectedCode(st.code)}
                      className={`rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                        active
                          ? "bg-[#0384b0] text-white shadow-[0_4px_12px_rgba(3,132,176,0.22)]"
                          : "border border-hairline bg-white text-ink-secondary hover:border-[#b7d3a8] hover:bg-[#f2f8ec] hover:text-ink"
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
                className="rounded-2xl border border-[#bfd9ab] border-t-[3px] border-t-[#3f7a19] bg-gradient-to-br from-[#f1f8ea] via-white to-[#e8f5fa] p-6 text-ink shadow-[0_14px_34px_rgba(63,122,25,0.1)] sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-accent">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>{current.regionLabel}</span>
                      </p>
                      <h3 className="mt-1 font-serif text-[30px] font-medium leading-tight text-ink sm:text-[34px]">
                        {current.name}
                      </h3>
                    </div>

                    {current.livesImpacted && (
                      <div className="rounded-xl border border-[#b2dfee] bg-[#e1f2f9] px-4 py-2 text-right shadow-[0_2px_8px_rgba(3,132,176,0.08)]">
                        <p className="font-serif text-[26px] font-medium leading-none text-[#02719a] tabular-nums">
                          {current.livesImpacted}
                        </p>
                        <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#055878]">
                          Lives Impacted
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-[15px] leading-[1.65] text-ink-secondary">
                    {current.highlight}
                  </p>

                  {/* Softly highlighted light metric cards lifted off the green-to-sky tint */}
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      { icon: Building2, val: current.districts, label: "Districts", tone: "text-accent" },
                      { icon: Layers, val: current.blocks, label: "Blocks", tone: "text-water" },
                      { icon: Users, val: current.villages, label: "Villages", tone: "text-accent" },
                      { icon: MapPin, val: current.majorProjects, label: "Major Projects", tone: "text-water" },
                      { icon: CheckCircle2, val: current.completedProjects, label: "Completed", tone: "text-accent" },
                    ].map(({ icon: Icon, val, label, tone }) => (
                      <div
                        key={label}
                        className="rounded-xl border border-[#d6e5ca] bg-white/92 px-3.5 py-3 shadow-[0_2px_8px_rgba(63,122,25,0.06)]"
                      >
                        <div className="flex items-center gap-1.5 text-ink-secondary">
                          <Icon className={`h-3.5 w-3.5 ${tone}`} strokeWidth={1.75} />
                          <span className="text-[11.5px] font-medium">{label}</span>
                        </div>
                        <p className="mt-1.5 font-serif text-[25px] font-medium leading-none text-ink tabular-nums">
                          {val}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#d6e5ca] pt-4">
                  <Link
                    href={current.href}
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-accent transition-colors hover:text-accent-hover"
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
