"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Building2, HeartHandshake, Mail, Users, X } from "lucide-react";

export function SupportModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-2xl border border-hairline bg-card p-6 shadow-[0_24px_56px_rgba(26,25,22,0.2)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[13px] font-medium text-accent">Support SDF</p>
                <h2
                  id="support-modal-title"
                  className="mt-1 font-serif text-[26px] font-medium leading-tight text-ink"
                >
                  Contribute to community-led change
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close support dialog"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-page text-ink transition-colors duration-150 hover:bg-raised"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <p className="mt-3 text-[14px] leading-[1.6] text-ink-secondary">
              Your support strengthens grassroots programmes in health, education, agriculture, rural livelihoods and clean water across India.
            </p>

            {/* TODO: CLIENT TO SUPPLY direct bank/UPI/80G details for instant donation instructions */}
            <div className="mt-6 space-y-3">
              <Link
                href="/get-involved"
                onClick={onClose}
                className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-page p-4 transition-colors duration-150 hover:border-accent/40 hover:bg-raised"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-card">
                    <HeartHandshake className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[15px] font-medium text-ink">
                      Individual and philanthropic support
                    </p>
                    <p className="text-[13px] text-ink-secondary">
                      Request verified trust contribution details
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.5} />
              </Link>

              <Link
                href="/partner-with-us"
                onClick={onClose}
                className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-page p-4 transition-colors duration-150 hover:border-accent/40 hover:bg-raised"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-card text-accent">
                    <Building2 className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[15px] font-medium text-ink">
                      CSR and institutional partnerships
                    </p>
                    <p className="text-[13px] text-ink-secondary">
                      Collaborate on sector-focused district programmes
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.5} />
              </Link>

              <Link
                href="/get-involved#volunteer"
                onClick={onClose}
                className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-page p-4 transition-colors duration-150 hover:border-accent/40 hover:bg-raised"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-card text-accent">
                    <Users className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[15px] font-medium text-ink">
                      Volunteer or share skills
                    </p>
                    <p className="text-[13px] text-ink-secondary">
                      Join field documentation, training or outreach
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 text-[13px]">
              <a
                href="mailto:chairman@sdftrust.org?subject=Supporting%20SDF%20Programmes"
                className="inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                <span>chairman@sdftrust.org</span>
              </a>
              <span className="text-[12px] text-ink-muted">
                Indian Trust Act 1882
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
