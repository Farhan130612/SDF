"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, X } from "lucide-react";

export type GalleryItem = {
  id: string;
  title: string;
  date: string;
  program: string;
  location: string;
  caption: string;
  src: string;
  alt: string;
  note?: string;
};

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.program)))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.program === selectedCategory);

  useEffect(() => {
    if (!activeItem) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveItem(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeItem]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-hairline pb-4">
        {categories.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`relative inline-flex h-10 items-center rounded-lg px-4 text-[13px] font-medium transition-colors duration-150 ${
                active
                  ? "text-card"
                  : "border border-hairline bg-card text-ink-secondary hover:bg-raised hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="galleryFilterPill"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-lg bg-ink"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((item) => (
          <motion.figure
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-card p-2 shadow-[0_1px_2px_rgba(26,25,22,0.04)] transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-[0_10px_28px_rgba(26,25,22,0.07)]"
          >
            <button
              type="button"
              onClick={() => setActiveItem(item)}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-raised text-left"
              aria-label={`Inspect image: ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                width={1200}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.04]"
              />
            </button>
            <figcaption className="p-4">
              <div className="flex items-center justify-between gap-2 text-[12px] text-ink-muted">
                <span className="font-medium text-accent">{item.program}</span>
                <span>{item.date}</span>
              </div>
              <h3 className="mt-1.5 font-serif text-[18px] font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
                {item.caption}
              </p>
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                <span>{item.location}</span>
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-[2px]"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-hairline bg-card p-3 shadow-[0_24px_56px_rgba(0,0,0,0.3)] sm:p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3">
                <div>
                  <p className="text-[13px] font-medium text-accent">
                    {activeItem.program} · {activeItem.location}
                  </p>
                  <h2 className="font-serif text-[20px] font-medium text-ink">
                    {activeItem.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-page text-ink hover:bg-raised"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>
              <div className="overflow-hidden rounded-xl bg-raised">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>
              <p className="mt-3 text-[14px] text-ink-secondary">
                {activeItem.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
