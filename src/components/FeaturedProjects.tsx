"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import type { FeaturedProject } from "@/lib/content";
import { ProjectModal, type ProjectModalData } from "./ProjectModal";

export function FeaturedProjects({
  tabs,
  projects,
}: {
  tabs: { id: string; label: string }[];
  projects: FeaturedProject[];
}) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "education-child-care");
  const [selectedProject, setSelectedProject] = useState<ProjectModalData | null>(null);

  const filtered = projects.filter((p) => p.tab === activeTab);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Featured programme focus areas"
        className="flex flex-wrap gap-2 border-b border-hairline pb-4"
      >
        {tabs.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`relative inline-flex h-10 items-center rounded-lg px-4 text-[14px] font-medium transition-colors duration-150 ${
                active
                  ? "text-card"
                  : "border border-hairline bg-card text-ink-secondary hover:bg-raised hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="featuredTabPill"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-lg bg-ink"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          role="tabpanel"
          className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-card p-2 shadow-[0_1px_2px_rgba(26,25,22,0.04)] transition-[border-color,box-shadow] duration-200 ease-unslop hover:border-accent/40 hover:shadow-[0_10px_28px_rgba(26,25,22,0.07)]"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-raised">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={960}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-4 pb-2">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-medium text-accent">{item.programName}</span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{item.location}</span>
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-[19px] font-medium leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-ink-secondary">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="mx-4 mb-3 mt-4 flex items-center justify-between gap-3 border-t border-hairline pt-3.5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedProject({
                      title: item.title,
                      programName: item.programName,
                      programSlug: item.programSlug,
                      location: item.location,
                      image: item.image,
                      description: item.summary,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink hover:text-accent transition-colors duration-150"
                >
                  <span>Quick view</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
                </button>

                <Link
                  href={`/programs/${item.programSlug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-hover transition-colors duration-150"
                >
                  <span>{item.programName}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
