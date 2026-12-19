"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  HeartHandshake,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { SiteSearch } from "./SiteSearch";
import { getProgramsData, getSiteData } from "@/lib/content";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const site = getSiteData();
  const { programs } = getProgramsData();
  const [mounted, setMounted] = useState(false);
  const [aboutExpanded, setAboutExpanded] = useState(true);
  const [programsExpanded, setProgramsExpanded] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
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
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const primaryPhone = site.organisation.phones.find((p) => p.showPublicly);
  const primaryEmail = site.organisation.emails[0];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname === `${href}/`;
  };

  const isSectionActive = (prefix: string) =>
    pathname === prefix || pathname.startsWith(`${prefix}/`);

  const linkClass = (active: boolean) =>
    `flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-[15px] font-medium transition-colors duration-150 ${
      active
        ? "bg-[#eef5e8] text-accent"
        : "text-ink hover:bg-raised"
    }`;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-[#142617]/40 backdrop-blur-[3px]"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Responsive slide-over navigation drawer (works on Desktop, Tablet & Mobile) */}
          <motion.div
            ref={panelRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 flex h-[100dvh] w-full max-w-[400px] flex-col border-l border-[#dce6d5] bg-white shadow-[-18px_0_48px_rgba(20,38,23,0.16)]"
          >
            {/* Drawer Header */}
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-hairline bg-white px-5">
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
                  className="h-9 w-auto object-contain mix-blend-multiply sm:h-10"
                />
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-white text-ink transition-colors hover:bg-raised"
              >
                <X className="h-4.5 w-4.5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Scrollable Body */}
            <nav
              className="flex-1 overflow-y-auto px-5 py-5"
              aria-label="Primary site navigation"
            >
              <div className="mb-5">
                <SiteSearch mobile onNavigate={onClose} />
              </div>

              <ul className="space-y-1">
                <li>
                  <Link href="/" onClick={onClose} className={linkClass(isActive("/"))}>
                    <span>Home</span>
                    {isActive("/") && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                  </Link>
                </li>

                {/* About Accordion */}
                <li>
                  <button
                    type="button"
                    aria-expanded={aboutExpanded}
                    onClick={() => setAboutExpanded((v) => !v)}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 text-[15px] font-medium transition-colors duration-150 ${
                      isSectionActive("/about")
                        ? "bg-[#eef5e8] text-accent"
                        : "text-ink hover:bg-raised"
                    }`}
                  >
                    <span>About</span>
                    <ChevronDown
                      className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
                        aboutExpanded ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {aboutExpanded && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="ml-4 mt-1 space-y-0.5 overflow-hidden border-l border-[#d6e5ca] pl-3.5"
                      >
                        {[
                          { href: "/about", label: "Who we are" },
                          { href: "/about/approach", label: "Our approach" },
                          { href: "/about/partners", label: "Our partners" },
                          { href: "/about/gallery", label: "Our gallery" },
                        ].map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={onClose}
                              className={`flex min-h-[40px] items-center rounded-lg px-3 text-[14px] transition-colors ${
                                isActive(item.href)
                                  ? "font-semibold text-water bg-water-tint"
                                  : "text-ink-secondary hover:bg-raised hover:text-ink"
                              }`}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>

                {/* Programmes Accordion */}
                <li>
                  <button
                    type="button"
                    aria-expanded={programsExpanded}
                    onClick={() => setProgramsExpanded((v) => !v)}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 text-[15px] font-medium transition-colors duration-150 ${
                      isSectionActive("/programs")
                        ? "bg-[#eef5e8] text-accent"
                        : "text-ink hover:bg-raised"
                    }`}
                  >
                    <span>Programmes</span>
                    <span className="flex items-center gap-2">
                      <span className="rounded-full bg-[#e1f2f9] px-2 py-0.5 text-[11px] font-semibold text-[#02719a]">
                        8
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
                          programsExpanded ? "rotate-180" : ""
                        }`}
                        strokeWidth={1.75}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {programsExpanded && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="ml-4 mt-1 space-y-0.5 overflow-hidden border-l border-[#d6e5ca] pl-3.5"
                      >
                        <li>
                          <Link
                            href="/programs"
                            onClick={onClose}
                            className={`flex min-h-[40px] items-center justify-between rounded-lg px-3 text-[14px] font-semibold transition-colors ${
                              isActive("/programs")
                                ? "text-water bg-water-tint"
                                : "text-accent hover:bg-[#eef5e8]"
                            }`}
                          >
                            <span>All 8 programmes</span>
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </Link>
                        </li>
                        {programs.map((prog) => (
                          <li key={prog.slug}>
                            <Link
                              href={`/programs/${prog.slug}`}
                              onClick={onClose}
                              className={`flex min-h-[40px] items-center justify-between rounded-lg px-3 text-[14px] transition-colors ${
                                isActive(`/programs/${prog.slug}`)
                                  ? "font-semibold text-water bg-water-tint"
                                  : "text-ink-secondary hover:bg-raised hover:text-ink"
                              }`}
                            >
                              <span>{prog.name}</span>
                              <span className="text-[11px] text-ink-muted tabular-nums">
                                {prog.projects.length}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>

                <li>
                  <Link href="/news" onClick={onClose} className={linkClass(isSectionActive("/news"))}>
                    <span>News</span>
                    {isSectionActive("/news") && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources"
                    onClick={onClose}
                    className={linkClass(isSectionActive("/resources"))}
                  >
                    <span>Resources</span>
                    {isSectionActive("/resources") && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/partner-with-us"
                    onClick={onClose}
                    className={linkClass(isSectionActive("/partner-with-us"))}
                  >
                    <span>Partner With Us</span>
                    {isSectionActive("/partner-with-us") && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/get-involved"
                    onClick={onClose}
                    className={linkClass(isSectionActive("/get-involved"))}
                  >
                    <span>Get Involved</span>
                    {isSectionActive("/get-involved") && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className={linkClass(isSectionActive("/contact"))}
                  >
                    <span>Contact</span>
                    {isSectionActive("/contact") && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Drawer Footer Actions */}
            <div className="shrink-0 space-y-3 border-t border-hairline bg-[#f4f7f2] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <Link
                href="/donate"
                onClick={onClose}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-[14.5px] font-semibold text-white shadow-[0_6px_18px_rgba(63,122,25,0.22)] transition-colors duration-150 hover:bg-accent-hover"
              >
                <HeartHandshake className="h-4 w-4" strokeWidth={1.75} />
                <span>Donate &amp; Support SDF</span>
              </Link>

              <div className="grid grid-cols-1 gap-2">
                {primaryPhone && (
                  <a
                    href={`tel:${primaryPhone.number.replace(/\s+/g, "")}`}
                    className="flex min-h-[40px] items-center gap-2.5 rounded-xl border border-[#d6e5ca] bg-white px-3.5 text-[13px] text-ink-secondary transition-colors hover:border-accent/40 hover:text-ink"
                  >
                    <Phone className="h-4 w-4 text-water" strokeWidth={1.65} />
                    <span className="tabular-nums">{primaryPhone.number}</span>
                  </a>
                )}
                {primaryEmail && (
                  <a
                    href={`mailto:${primaryEmail.address}`}
                    className="flex min-h-[40px] items-center gap-2.5 rounded-xl border border-[#d6e5ca] bg-white px-3.5 text-[13px] text-ink-secondary transition-colors hover:border-accent/40 hover:text-ink"
                  >
                    <Mail className="h-4 w-4 text-water" strokeWidth={1.65} />
                    <span className="truncate">{primaryEmail.address}</span>
                  </a>
                )}
              </div>

              <div className="flex items-center justify-between pt-1 text-[12px] text-ink-muted">
                <span>Follow SDF</span>
                <a
                  href={site.organisation.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-water hover:underline"
                >
                  Instagram {site.organisation.instagram.handle}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
