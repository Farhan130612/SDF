"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import type { FieldRegion } from "@/lib/content";

export function RegionalExplorer({ regions }: { regions: FieldRegion[] }) {
  const [activeId, setActiveId] = useState(regions[0]?.id ?? "odisha");
  const activeRegion = regions.find((r) => r.id === activeId) ?? regions[0];

  if (!activeRegion) return null;

  return (
    <div>
      <p className="text-[13px] font-semibold text-accent">
        Field presence
      </p>
      <h2 className="mt-1.5 font-serif text-[30px] font-medium leading-[1.15] text-ink sm:text-[36px]">
        Where SDF works on the ground
      </h2>

      <div
        role="tablist"
        aria-label="Field operation regions"
        className="no-scrollbar mt-6 flex gap-2 overflow-x-auto border-b border-hairline pb-4"
      >
        {regions.map((reg) => {
          const isActive = reg.id === activeRegion.id;
          return (
            <button
              key={reg.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveId(reg.id)}
              className={`relative inline-flex h-10 shrink-0 items-center rounded-xl px-4 text-[14px] font-medium transition-colors duration-150 ${
                isActive
                  ? "text-card"
                  : "bg-card text-ink-secondary hover:bg-raised hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="regionTabPill"
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-xl bg-ink"
                />
              )}
              <span className="relative z-10">{reg.region}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeRegion.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{activeRegion.region}</span>
            </span>
            <span className="text-[13px] text-ink-muted">
              · {activeRegion.focus}
            </span>
          </div>

          <h3 className="mt-3 font-serif text-[24px] font-medium leading-snug text-ink sm:text-[26px]">
            {activeRegion.headline}
          </h3>

          <p className="mt-3 text-[15px] leading-[1.7] text-ink-secondary">
            {activeRegion.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
            <div className="flex items-center gap-3.5">
              <img
                src={activeRegion.image}
                alt={activeRegion.imageAlt}
                width={112}
                height={84}
                className="h-14 w-20 rounded-xl object-cover"
              />
              <div>
                <p className="font-serif text-[24px] font-medium leading-none text-accent tabular-nums">
                  {activeRegion.statValue}
                </p>
                <p className="mt-1 text-[12px] text-ink-muted">
                  {activeRegion.statLabel}
                </p>
              </div>
            </div>

            <Link
              href={`/programs/${activeRegion.programSlug}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-medium text-card transition-colors duration-150 hover:bg-accent-hover active:scale-[0.98]"
            >
              <span>{activeRegion.programLabel}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
