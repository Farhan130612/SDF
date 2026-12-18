"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

export type LifecycleStage = {
  step: string;
  title: string;
  description: string;
};

export function LifecycleExplorer({ stages }: { stages: LifecycleStage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex] ?? stages[0];

  if (!current) return null;

  return (
    <div className="rounded-2xl border border-hairline bg-page p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
        {stages.map((stage, idx) => {
          const active = idx === activeIndex;
          const past = idx < activeIndex;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group flex flex-col items-start rounded-xl border p-4 text-left transition-colors duration-150 ${
                active
                  ? "border-accent bg-card shadow-[0_4px_14px_rgba(25,74,54,0.08)]"
                  : "border-hairline bg-card/60 hover:bg-card"
              }`}
            >
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-medium tabular-nums transition-colors duration-150 ${
                  active
                    ? "bg-accent text-card"
                    : past
                    ? "bg-accent-tint text-accent"
                    : "bg-raised text-ink-muted"
                }`}
              >
                {past ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : idx + 1}
              </span>
              <span className="mt-3 text-[14px] font-medium text-ink">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-hairline bg-card p-6 sm:flex-row sm:items-center"
        >
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-accent">
              Stage {activeIndex + 1} of {stages.length}
            </p>
            <h3 className="mt-1 font-serif text-[22px] font-medium text-ink">
              {current.title}
            </h3>
            <p className="mt-2 text-[15px] leading-[1.65] text-ink-secondary">
              {current.description}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="h-10 rounded-lg border border-hairline bg-page px-4 text-[13px] font-medium text-ink transition-colors hover:bg-raised disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeIndex === stages.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(stages.length - 1, i + 1))}
              className="h-10 rounded-lg bg-accent px-4 text-[13px] font-medium text-card transition-colors hover:bg-accent-hover disabled:opacity-40"
            >
              Next stage
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
