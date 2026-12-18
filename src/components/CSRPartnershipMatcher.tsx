"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { ProgramArea } from "@/lib/content";

export function CSRPartnershipMatcher({ programs }: { programs: ProgramArea[] }) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    programs[0]?.slug ?? "health",
    programs[1]?.slug ?? "agriculture",
  ]);

  function toggleSlug(slug: string) {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  const matched = programs.filter((p) => selectedSlugs.includes(p.slug));
  const totalProjects = matched.reduce((acc, p) => acc + p.projects.length, 0);
  const selectedNames = matched.map((p) => p.name).join(", ");

  return (
    <div className="rounded-2xl border border-hairline bg-card p-6 shadow-[0_4px_20px_rgba(26,25,22,0.04)] sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-medium text-accent">
            Interactive scope planner
          </p>
          <h2 className="mt-1 font-serif text-[26px] font-medium text-ink">
            Align your CSR priorities with SDF programmes
          </h2>
          <p className="mt-1.5 text-[14px] text-ink-secondary">
            Select one or more thematic sectors below to preview active field initiatives and draft an enquiry.
          </p>
        </div>
        <div className="shrink-0 rounded-xl bg-raised px-4 py-2.5">
          <p className="font-serif text-[22px] font-medium leading-none text-accent tabular-nums">
            {totalProjects}
          </p>
          <p className="mt-1 text-[12px] text-ink-muted">
            Matching field projects
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {programs.map((prog) => {
          const active = selectedSlugs.includes(prog.slug);
          return (
            <button
              key={prog.slug}
              type="button"
              onClick={() => toggleSlug(prog.slug)}
              aria-pressed={active}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-[14px] font-medium transition-colors duration-150 ${
                active
                  ? "border-accent bg-accent text-card"
                  : "border-hairline bg-page text-ink-secondary hover:bg-raised hover:text-ink"
              }`}
            >
              {active && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
              <span>{prog.name}</span>
            </button>
          );
        })}
      </div>

      {matched.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {matched.map((prog) => (
            <Link
              key={prog.slug}
              href={`/programs/${prog.slug}`}
              className="group flex items-start gap-3.5 rounded-xl border border-hairline bg-page p-4 transition-colors duration-150 hover:border-accent/40 hover:bg-card"
            >
              <img
                src={prog.image.src}
                alt={prog.image.alt}
                width={160}
                height={120}
                className="h-16 w-20 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <p className="text-[15px] font-medium text-ink group-hover:text-accent">
                  {prog.name}
                </p>
                <p className="mt-0.5 text-[12px] text-ink-muted">
                  {prog.microHeading}
                </p>
                <p className="mt-1.5 text-[13px] font-medium text-accent tabular-nums">
                  {prog.projects.length} active initiatives
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-[14px] text-ink-muted">
          Select at least one sector above to view matching SDF initiatives.
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
        <p className="text-[13px] text-ink-secondary">
          {matched.length > 0
            ? `Selected scope: ${selectedNames}`
            : "No sectors selected"}
        </p>
        <a
          href={`mailto:chairman@sdftrust.org?subject=${encodeURIComponent(
            `CSR Partnership Inquiry: ${selectedNames || "General"}`
          )}`}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-[14px] font-medium text-card transition-colors duration-150 hover:bg-accent-hover"
        >
          <span>Email partnership team with selection</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
