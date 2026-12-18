"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, HeartHandshake, Menu } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { SiteSearch } from "./SiteSearch";
import { SupportModal } from "./SupportModal";
import { getProgramsData, getSiteData } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const site = getSiteData();
  const { programs } = getProgramsData();

  const [openMenu, setOpenMenu] = useState<"about" | "programs" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const aboutRef = useRef<HTMLDivElement>(null);
  const programsRef = useRef<HTMLDivElement>(null);
  const hoverOpenedRef = useRef<"about" | "programs" | null>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (
        aboutRef.current &&
        !aboutRef.current.contains(target) &&
        programsRef.current &&
        !programsRef.current.contains(target)
      ) {
        setOpenMenu(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-lg px-2 xl:px-2.5 h-9 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 ease-unslop ${
      active
        ? "bg-accent-tint text-accent"
        : "text-ink-secondary hover:text-ink hover:bg-raised"
    }`;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-card"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 border-b border-hairline bg-card/95 backdrop-blur-md transition-shadow duration-200 ease-unslop ${
          scrolled ? "shadow-[0_6px_24px_rgba(26,25,22,0.06)]" : ""
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-lg py-1 pr-2 focus-visible:outline-2"
            aria-label="Sustainable Development Foundation Home"
          >
            <img
              src="/images/sdf-logo.png"
              alt={site.organisation.fullName}
              width={916}
              height={288}
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
            <Link href="/" className={navLinkClass(pathname === "/")}>
              Home
            </Link>

            <div
              ref={aboutRef}
              className="relative"
              onMouseEnter={() => {
                hoverOpenedRef.current = "about";
                setOpenMenu("about");
              }}
              onMouseLeave={() => {
                hoverOpenedRef.current = null;
                setOpenMenu(null);
              }}
            >
              <button
                type="button"
                aria-expanded={openMenu === "about"}
                aria-haspopup="true"
                onClick={() => {
                  if (hoverOpenedRef.current === "about") {
                    hoverOpenedRef.current = null;
                    setOpenMenu("about");
                  } else {
                    setOpenMenu((prev) => (prev === "about" ? null : "about"));
                  }
                }}
                className={navLinkClass(isActive("/about"))}
              >
                <span>About</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ease-unslop ${
                    openMenu === "about" ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              <AnimatePresence>
                {openMenu === "about" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full pt-2"
                  >
                    <div className="w-64 rounded-xl border border-hairline bg-card p-1.5 shadow-[0_16px_36px_rgba(26,25,22,0.1)]">
                      {/* Note: Our Team (/about/team) stays hidden until client supplies confirmed bios & photos */}
                      <Link
                        href="/about"
                        className={`flex flex-col rounded-lg px-3 py-2.5 transition-colors duration-150 ${
                          pathname === "/about" || pathname === "/about/"
                            ? "bg-accent-tint text-accent"
                            : "text-ink-secondary hover:bg-raised hover:text-ink"
                        }`}
                      >
                        <span className="text-[14px] font-medium">Who we are</span>
                        <span className="text-[12px] text-ink-muted">
                          Mission, vision &amp; registration
                        </span>
                      </Link>
                      <Link
                        href="/about/approach"
                        className={`flex flex-col rounded-lg px-3 py-2.5 transition-colors duration-150 ${
                          isActive("/about/approach")
                            ? "bg-accent-tint text-accent"
                            : "text-ink-secondary hover:bg-raised hover:text-ink"
                        }`}
                      >
                        <span className="text-[14px] font-medium">Our approach</span>
                        <span className="text-[12px] text-ink-muted">
                          How village institutions own change
                        </span>
                      </Link>
                      <Link
                        href="/about/partners"
                        className={`flex flex-col rounded-lg px-3 py-2.5 transition-colors duration-150 ${
                          isActive("/about/partners")
                            ? "bg-accent-tint text-accent"
                            : "text-ink-secondary hover:bg-raised hover:text-ink"
                        }`}
                      >
                        <span className="text-[14px] font-medium">Our partners</span>
                        <span className="text-[12px] text-ink-muted">
                          CSR &amp; institutional supporters
                        </span>
                      </Link>
                      <Link
                        href="/about/gallery"
                        className={`flex flex-col rounded-lg px-3 py-2.5 transition-colors duration-150 ${
                          isActive("/about/gallery")
                            ? "bg-accent-tint text-accent"
                            : "text-ink-secondary hover:bg-raised hover:text-ink"
                        }`}
                      >
                        <span className="text-[14px] font-medium">Our gallery</span>
                        <span className="text-[12px] text-ink-muted">
                          Field photographs by programme
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div
              ref={programsRef}
              className="relative"
              onMouseEnter={() => {
                hoverOpenedRef.current = "programs";
                setOpenMenu("programs");
              }}
              onMouseLeave={() => {
                hoverOpenedRef.current = null;
                setOpenMenu(null);
              }}
            >
              <button
                type="button"
                aria-expanded={openMenu === "programs"}
                aria-haspopup="true"
                onClick={() => {
                  if (hoverOpenedRef.current === "programs") {
                    hoverOpenedRef.current = null;
                    setOpenMenu("programs");
                  } else {
                    setOpenMenu((prev) => (prev === "programs" ? null : "programs"));
                  }
                }}
                className={navLinkClass(isActive("/programs"))}
              >
                <span>Programmes</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ease-unslop ${
                    openMenu === "programs" ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              <AnimatePresence>
                {openMenu === "programs" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -left-20 top-full pt-2"
                  >
                    <div className="w-[660px] rounded-2xl border border-hairline bg-card p-3.5 shadow-[0_16px_36px_rgba(26,25,22,0.1)]">
                      <div className="mb-2.5 flex items-center justify-between border-b border-hairline px-2 pb-2.5">
                        <span className="text-[13px] font-medium text-ink-secondary">
                          Eight integrated programme areas
                        </span>
                        <Link
                          href="/programs"
                          className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:text-accent-hover"
                        >
                          <span>All programmes</span>
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {programs.map((prog) => (
                          <Link
                            key={prog.slug}
                            href={`/programs/${prog.slug}`}
                            className={`flex items-center gap-3 rounded-xl p-2 transition-colors duration-150 ${
                              isActive(`/programs/${prog.slug}`)
                                ? "bg-accent-tint text-accent"
                                : "text-ink-secondary hover:bg-raised hover:text-ink"
                            }`}
                          >
                            <img
                              src={prog.image.src}
                              alt=""
                              width={80}
                              height={60}
                              className="h-11 w-14 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-[14px] font-medium text-ink">
                                {prog.name}
                              </p>
                              <p className="truncate text-[12px] text-ink-muted">
                                {prog.microHeading}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/news" className={navLinkClass(isActive("/news"))}>
              News
            </Link>
            <Link href="/resources" className={navLinkClass(isActive("/resources"))}>
              Resources
            </Link>
            <Link
              href="/partner-with-us"
              className={navLinkClass(isActive("/partner-with-us"))}
            >
              Partner With Us
            </Link>
            <Link href="/contact" className={navLinkClass(isActive("/contact"))}>
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden lg:block">
              <SiteSearch />
            </div>

            <button
              type="button"
              onClick={() => setSupportOpen(true)}
              className="hidden h-9 shrink-0 items-center gap-2 rounded-lg bg-accent px-4 text-[13.5px] font-medium text-card transition-colors duration-150 ease-unslop hover:bg-accent-hover active:scale-[0.98] lg:inline-flex"
            >
              <HeartHandshake className="h-4 w-4" strokeWidth={1.5} />
              <span>Donate</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-card text-ink transition-colors duration-150 hover:bg-raised lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />
    </>
  );
}
