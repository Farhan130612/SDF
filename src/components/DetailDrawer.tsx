"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, HeartHandshake, MapPin, X } from "lucide-react";

export type DrawerPayload = {
  eyebrow: string;
  title: string;
  location?: string;
  statValue?: string;
  statLabel?: string;
  image?: string;
  imageAlt?: string;
  description: string;
  highlights?: string[];
  primaryHref: string;
  primaryLabel: string;
};

export function DetailDrawer({
  item,
  onClose,
}: {
  item: DrawerPayload | null;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!item) return;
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
  }, [item, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#151c17]/60 backdrop-blur-[3px]"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[100dvh] w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/12 bg-accent-dark p-6 text-[#f8f4ed] shadow-[-24px_0_64px_rgba(0,0,0,0.35)] sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4">
                <span className="text-[12px] font-semibold tracking-[0.06em] text-[#e0b280] uppercase">
                  {item.eyebrow}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close detail view"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/15"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              {item.image && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/15 bg-black/20">
                  <img
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              )}

              <div className="mt-6">
                {item.location && (
                  <p className="mb-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#e0b280]">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{item.location}</span>
                  </p>
                )}

                <h2 className="font-serif text-[30px] font-medium leading-[1.12] text-[#faf7f2] sm:text-[34px]">
                  {item.title}
                </h2>

                {item.statValue && (
                  <div className="mt-4 inline-flex items-baseline gap-2.5 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5">
                    <span className="font-serif text-[26px] font-medium leading-none text-[#e0b280] tabular-nums">
                      {item.statValue}
                    </span>
                    {item.statLabel && (
                      <span className="text-[12.5px] text-white/78">
                        {item.statLabel}
                      </span>
                    )}
                  </div>
                )}

                <p className="mt-5 text-[15px] leading-[1.72] text-white/85">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-white/12 pt-4">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-[14px] text-white/82"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0b280]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/12 pt-5">
              <Link
                href={item.primaryHref}
                onClick={onClose}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#e0b280] px-5 text-[14px] font-semibold text-[#1d2b22] transition-colors hover:bg-[#ebc498]"
              >
                <span>{item.primaryLabel}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                href="/donate"
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-[14px] font-medium text-white hover:bg-white/20"
              >
                <HeartHandshake className="h-4 w-4 text-[#e0b280]" strokeWidth={1.75} />
                <span>Support</span>
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
