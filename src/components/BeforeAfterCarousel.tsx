"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, MinusCircle } from "lucide-react";

const TRANSFORMATIONS = [
  {
    id: "irrigation",
    badge: "Agriculture & Water",
    title: "Sustainable Agriculture and Water Management",
    programSlug: "agriculture",
    beforeLabel: "Baseline Challenge",
    beforeImage: "/images/prog-water.jpg",
    beforePoints: [
      "Seasonal water scarcity in drought-prone belts",
      "High dependence on rain-fed single cropping",
      "Soil moisture depletion and post-harvest losses",
    ],
    afterLabel: "Community Outcome",
    afterImage: "/images/prog-agriculture.jpg",
    afterPoints: [
      "Community rainwater harvesting and drip irrigation",
      "Diversified climate-resilient crops and millets",
      "Solar pumps and hands-on farmer training",
    ],
  },
  {
    id: "enterprise",
    badge: "Women Micro-Enterprise",
    title: "Women-Led Self-Help Groups and Producer Collectives",
    programSlug: "livelihood",
    beforeLabel: "Baseline Challenge",
    beforeImage: "/images/who-we-are.jpg",
    beforePoints: [
      "Informal subsistence work with irregular earnings",
      "Dependence on local intermediaries for sales",
      "Limited access to modern tools and training",
    ],
    afterLabel: "Community Outcome",
    afterImage: "/images/prog-livelihood.jpg",
    afterPoints: [
      "Technology-driven women producer organisations",
      "Direct rural mart and artisan craft market linkages",
      "Structured vocational training and enterprise support",
    ],
  },
  {
    id: "schools",
    badge: "Education & WASH",
    title: "AVS Green Villages and Model Anganwadi Centres",
    programSlug: "education",
    beforeLabel: "Baseline Challenge",
    beforeImage: "/images/prog-gender.jpg",
    beforePoints: [
      "Limited digital and early childhood learning spaces",
      "School sanitation and menstrual hygiene gaps",
      "Higher adolescent girls dropout risk",
    ],
    afterLabel: "Community Outcome",
    afterImage: "/images/prog-education.jpg",
    afterPoints: [
      "Digital classrooms, libraries and model Anganwadis",
      "Girls sanitation facilities and handwashing stations",
      "Health screening, nutrition and counselling support",
    ],
  },
];

export function BeforeAfterCarousel() {
  const [index, setIndex] = useState(0);
  const current = TRANSFORMATIONS[index];

  const prev = () => setIndex((i) => (i - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
  const next = () => setIndex((i) => (i + 1) % TRANSFORMATIONS.length);

  return (
    <div className="relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-semibold text-accent">
            Ground Transformation
          </p>
          <h2 className="mt-1 font-serif text-[28px] font-medium leading-[1.15] text-ink sm:text-[36px]">
            From local challenges to community ownership
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous transformation story"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong bg-card text-ink transition-colors hover:bg-accent hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next transformation story"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong bg-card text-ink transition-colors hover:bg-accent hover:text-white"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-3xl border border-hairline bg-card p-5 shadow-[0_12px_36px_rgba(28,32,24,0.06)] sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
            <div>
              <span className="inline-block rounded-full bg-accent-tint px-3 py-1 text-[12px] font-semibold text-accent">
                {current.badge}
              </span>
              <h3 className="mt-2 font-serif text-[22px] font-medium text-ink sm:text-[26px]">
                {current.title}
              </h3>
            </div>
            <Link
              href={`/programs/${current.programSlug}`}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent hover:text-accent-hover"
            >
              <span>Read programme brief</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Before */}
            <div className="overflow-hidden rounded-2xl border border-hairline bg-page">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={current.beforeImage}
                  alt={`${current.title} baseline context`}
                  className="h-full w-full object-cover grayscale-[20%]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                  BEFORE
                </span>
              </div>
              <div className="p-5">
                <p className="text-[13px] font-semibold text-ink-muted">
                  {current.beforeLabel}
                </p>
                <ul className="mt-3 space-y-2">
                  {current.beforePoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[14px] text-ink-secondary">
                      <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-earth" strokeWidth={1.5} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* After */}
            <div className="overflow-hidden rounded-2xl border border-accent/30 bg-accent-tint/40">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={current.afterImage}
                  alt={`${current.title} community outcome`}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                  AFTER
                </span>
              </div>
              <div className="p-5">
                <p className="text-[13px] font-semibold text-accent">
                  {current.afterLabel}
                </p>
                <ul className="mt-3 space-y-2">
                  {current.afterPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[14px] font-medium text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Indicator dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {TRANSFORMATIONS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`View transformation ${i + 1}: ${t.title}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  i === index ? "w-6 bg-accent" : "w-2 bg-hairline-strong hover:bg-accent/50"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
