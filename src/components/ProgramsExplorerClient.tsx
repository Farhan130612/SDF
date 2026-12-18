"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProgramArea } from "@/lib/content";
import { ProjectModal, type ProjectModalData } from "./ProjectModal";

export function ProgramsExplorerClient({ programs }: { programs: ProgramArea[] }) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [modalProject, setModalProject] = useState<ProjectModalData | null>(null);

  const visiblePrograms =
    selectedSlug === "all"
      ? programs
      : programs.filter((p) => p.slug === selectedSlug);

  return (
    <div>
      {/* Horizontal category tab bar (matches reference video) */}
      <div
        role="tablist"
        aria-label="Filter programmes by thematic sector"
        className="no-scrollbar flex gap-2 overflow-x-auto border-b border-hairline pb-4"
      >
        <button
          role="tab"
          type="button"
          aria-selected={selectedSlug === "all"}
          onClick={() => setSelectedSlug("all")}
          className={`relative inline-flex h-10 shrink-0 items-center rounded-full px-5 text-[14px] font-medium transition-colors ${
            selectedSlug === "all"
              ? "text-white"
              : "border border-hairline bg-card text-ink-secondary hover:bg-raised hover:text-ink"
          }`}
        >
          {selectedSlug === "all" && (
            <motion.span
              layoutId="progSectorTab"
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 rounded-full bg-accent"
            />
          )}
          <span className="relative z-10">All Sectors</span>
        </button>

        {programs.map((prog) => {
          const active = selectedSlug === prog.slug;
          return (
            <button
              key={prog.slug}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedSlug(prog.slug)}
              className={`relative inline-flex h-10 shrink-0 items-center rounded-full px-4 text-[14px] font-medium transition-colors ${
                active
                  ? "text-white"
                  : "border border-hairline bg-card text-ink-secondary hover:bg-raised hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="progSectorTab"
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              )}
              <span className="relative z-10">{prog.shortTitle}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedSlug}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 space-y-12"
        >
          {visiblePrograms.map((prog) => (
            <section key={prog.slug} className="space-y-5">
              <div className="flex flex-col gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[12.5px] font-semibold text-earth">
                    {prog.microHeading}
                  </p>
                  <h2 className="mt-0.5 font-serif text-[26px] font-medium text-ink">
                    {prog.name}
                  </h2>
                </div>
                <Link
                  href={`/programs/${prog.slug}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent hover:text-accent-hover"
                >
                  <span>Open full {prog.shortTitle} brief</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {prog.projects.map((proj) => (
                  <article
                    key={proj.title}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-card shadow-[0_2px_10px_rgba(28,32,24,0.04)] transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-[0_10px_28px_rgba(28,32,24,0.08)]"
                  >
                    <div>
                      <div className="relative aspect-[16/9] overflow-hidden bg-raised">
                        <img
                          src={prog.image.src}
                          alt={proj.title}
                          width={800}
                          height={450}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.04]"
                        />
                        {proj.location && (
                          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-medium text-ink backdrop-blur-sm">
                            <MapPin className="h-3 w-3 text-accent" strokeWidth={1.75} />
                            <span>{proj.location}</span>
                          </span>
                        )}
                      </div>

                      <div className="p-5 pb-3">
                        <h3 className="font-serif text-[19px] font-medium leading-snug text-ink group-hover:text-accent transition-colors">
                          {proj.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-ink-secondary">
                          {proj.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setModalProject({
                            title: proj.title,
                            programName: prog.name,
                            programSlug: prog.slug,
                            location: proj.location,
                            image: prog.image.src,
                            description: proj.description,
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent hover:text-accent-hover"
                      >
                        <span>Explore Project</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </div>
  );
}
