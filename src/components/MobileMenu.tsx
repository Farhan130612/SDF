"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import { SiteSearch } from "./SiteSearch";
import { getProgramsData, getSiteData } from "@/lib/content";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const site = getSiteData();
  const { programs } = getProgramsData();
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [programsExpanded, setProgramsExpanded] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const primaryPhone = site.organisation.phones.find((p) => p.showPublicly);
  const primaryEmail = site.organisation.emails[0];

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="fixed inset-y-0 right-0 flex h-[100dvh] w-full max-w-sm flex-col border-l border-hairline bg-card shadow-[0_12px_36px_rgba(26,25,22,0.16)]"
      >
        <div className="flex h-[70px] shrink-0 items-center justify-between border-b border-hairline bg-white px-4">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center py-1"
            aria-label="Sustainable Development Foundation Home"
          >
            <img
              src="/images/sdf-logo.png"
              alt={site.organisation.fullName}
              width={916}
              height={288}
              className="h-10 w-auto object-contain mix-blend-multiply"
            />
          </Link>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline text-ink hover:bg-raised"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile menu">
          <div className="mb-4">
            <SiteSearch mobile onNavigate={onClose} />
          </div>
          <ul className="space-y-1">
            <li>
              <Link
                href="/"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-raised"
              >
                Home
              </Link>
            </li>

            <li>
              <button
                type="button"
                aria-expanded={aboutExpanded}
                onClick={() => setAboutExpanded((v) => !v)}
                className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-raised"
              >
                <span>About</span>
                <ChevronDown
                  className={`h-4 w-4 text-ink-muted transition-transform duration-150 ${
                    aboutExpanded ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              {aboutExpanded && (
                <ul className="ml-3 mt-1 space-y-1 border-l border-hairline pl-4">
                  <li>
                    <Link
                      href="/about"
                      onClick={onClose}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-[14px] text-ink-secondary hover:bg-raised hover:text-ink"
                    >
                      Who we are
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/approach"
                      onClick={onClose}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-[14px] text-ink-secondary hover:bg-raised hover:text-ink"
                    >
                      Our approach
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/partners"
                      onClick={onClose}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-[14px] text-ink-secondary hover:bg-raised hover:text-ink"
                    >
                      Our partners
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <button
                type="button"
                aria-expanded={programsExpanded}
                onClick={() => setProgramsExpanded((v) => !v)}
                className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-raised"
              >
                <span>Programmes</span>
                <ChevronDown
                  className={`h-4 w-4 text-ink-muted transition-transform duration-150 ${
                    programsExpanded ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              {programsExpanded && (
                <ul className="ml-3 mt-1 space-y-1 border-l border-hairline pl-4">
                  <li>
                    <Link
                      href="/programs"
                      onClick={onClose}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-[14px] font-medium text-ink hover:bg-raised"
                    >
                      All programmes
                    </Link>
                  </li>
                  {programs.map((prog) => (
                    <li key={prog.slug}>
                      <Link
                        href={`/programs/${prog.slug}`}
                        onClick={onClose}
                        className="flex min-h-[44px] items-center rounded-lg px-3 text-[14px] text-ink-secondary hover:bg-raised hover:text-ink"
                      >
                        {prog.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <Link
                href="/news"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-raised"
              >
                News
              </Link>
            </li>
            <li>
              <Link
                href="/resources"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-raised"
              >
                Resources
              </Link>
            </li>
            <li>
              <Link
                href="/about/gallery"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-raised"
              >
                Gallery
              </Link>
            </li>
            <li>
              <Link
                href="/partner-with-us"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-raised"
              >
                Partner With Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-raised"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="shrink-0 space-y-3 border-t border-hairline bg-page p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Link
            href="/donate"
            onClick={onClose}
            className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-accent px-4 text-[15px] font-medium text-card transition-colors duration-150 hover:bg-accent-hover"
          >
            Donate and support SDF
          </Link>

          <div className="grid grid-cols-1 gap-2">
            {primaryPhone && (
              <a
                href={`tel:${primaryPhone.number.replace(/\s+/g, "")}`}
                className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-hairline bg-card px-3 text-[13px] text-ink-secondary hover:text-ink"
              >
                <Phone className="h-4 w-4 text-accent" strokeWidth={1.5} />
                <span className="tabular-nums">{primaryPhone.number}</span>
              </a>
            )}
            {primaryEmail && (
              <a
                href={`mailto:${primaryEmail.address}`}
                className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-hairline bg-card px-3 text-[13px] text-ink-secondary hover:text-ink"
              >
                <Mail className="h-4 w-4 text-accent" strokeWidth={1.5} />
                <span className="truncate">{primaryEmail.address}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
