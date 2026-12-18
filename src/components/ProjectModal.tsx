"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin, X } from "lucide-react";

export type ProjectModalData = {
  title: string;
  programName: string;
  programSlug: string;
  location?: string;
  image?: string;
  description: string;
};

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectModalData | null;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-hairline bg-card shadow-[0_24px_56px_rgba(26,25,22,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            {project.image && (
              <div className="relative aspect-[16/8] w-full bg-raised">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close initiative details"
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-card/90 text-ink backdrop-blur-sm transition-colors hover:bg-card"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            )}

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-[13px]">
                    <span className="font-medium text-accent">{project.programName}</span>
                    {project.location && (
                      <span className="inline-flex items-center gap-1 text-ink-muted">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{project.location}</span>
                      </span>
                    )}
                  </div>
                  <h2
                    id="project-modal-title"
                    className="mt-2 font-serif text-[24px] font-medium leading-[1.2] text-ink"
                  >
                    {project.title}
                  </h2>
                </div>

                {!project.image && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close initiative details"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-page text-ink transition-colors duration-150 hover:bg-raised"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              <p className="mt-3.5 text-[15px] leading-[1.7] text-ink-secondary">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-5">
                <Link
                  href="/partner-with-us"
                  onClick={onClose}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-[14px] font-medium text-card transition-colors duration-150 hover:bg-accent-hover active:scale-[0.98]"
                >
                  <span>Partner on this initiative</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href={`/programs/${project.programSlug}`}
                  onClick={onClose}
                  className="inline-flex h-11 items-center rounded-lg border border-hairline bg-page px-5 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-raised"
                >
                  Explore {project.programName}
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
