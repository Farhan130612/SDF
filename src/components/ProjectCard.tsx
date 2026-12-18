"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { ProgramProject } from "@/lib/content";
import { ProjectModal } from "./ProjectModal";

export function ProjectCard({
  project,
  index,
  programName,
  programSlug,
  programImage,
}: {
  project: ProgramProject;
  index: number;
  programName: string;
  programSlug: string;
  programImage?: string;
}) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <article className="group flex h-full flex-col justify-between rounded-2xl border border-hairline bg-card p-6 shadow-[0_1px_2px_rgba(26,25,22,0.04)] transition-[border-color,box-shadow] duration-200 ease-unslop hover:border-accent/40 hover:shadow-[0_10px_28px_rgba(26,25,22,0.07)]">
        <div>
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex h-6 items-center rounded-md bg-raised px-2 text-[12px] font-medium text-ink-secondary tabular-nums">
              Initiative {index + 1}
            </span>
            {project.location && (
              <span className="inline-flex items-center gap-1 text-[12px] text-ink-muted">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.5} />
                <span>{project.location}</span>
              </span>
            )}
          </div>

          <h3 className="mt-4 font-serif text-[19px] font-medium leading-snug text-ink group-hover:text-accent transition-colors duration-150">
            {project.title}
          </h3>

          <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.6] text-ink-secondary">
            {project.description}
          </p>
        </div>

        <div className="mt-5 border-t border-hairline pt-4">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-hover transition-colors duration-150"
          >
            <span>Open full overview</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </article>

      <ProjectModal
        project={
          modalOpen
            ? {
                title: project.title,
                programName,
                programSlug,
                location: project.location,
                image: programImage,
                description: project.description,
              }
            : null
        }
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
