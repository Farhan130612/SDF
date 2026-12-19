"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HeartHandshake, Menu } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { SiteSearch } from "./SiteSearch";
import { getSiteData } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const site = getSiteData();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hideDuringHero, setHideDuringHero] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 16);

      // Keep the full-screen 3D scroll animation completely unobstructed on the landing page
      if (pathname === "/") {
        const hero = document.querySelector<HTMLElement>("[data-parallax-hero]");
        if (hero) {
          const heroEnd = hero.offsetTop + hero.offsetHeight - window.innerHeight;
          setHideDuringHero(y > 60 && y < heroEnd - 40);
          return;
        }
      }
      setHideDuringHero(false);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-card"
      >
        Skip to main content
      </a>

      {/* Clean minimal header: no horizontal nav bar clutter (full navigation lives cleanly in the Footer and Menu drawer).
          Fades smoothly away during the full-screen 3D scroll hero on / so the animation owns 100% of the screen. */}
      <header
        className={`${
          isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
        } z-40 transition-all duration-300 ease-unslop ${
          hideDuringHero ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"
        } ${
          isHome && !scrolled
            ? "border-b border-transparent bg-transparent"
            : "border-b border-hairline bg-[#faf7f2]/92 backdrop-blur-md shadow-[0_4px_20px_rgba(30,33,28,0.06)]"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          <Link
            href="/"
            className="flex shrink-0 items-center py-1 focus-visible:outline-2"
            aria-label="Sustainable Development Foundation Home"
          >
            <img
              src="/images/sdf-logo.png"
              alt={site.organisation.fullName}
              width={916}
              height={288}
              className="h-9 w-auto object-contain mix-blend-multiply sm:h-11"
            />
          </Link>

          <div className="flex items-center gap-2.5">
            <div className="hidden md:block">
              <SiteSearch />
            </div>

            <Link
              href="/donate"
              className="hidden h-9 shrink-0 items-center gap-2 rounded-full bg-accent px-4 text-[13.5px] font-semibold text-[#faf7f2] shadow-[0_4px_14px_rgba(35,83,58,0.18)] transition-colors duration-150 ease-unslop hover:bg-accent-hover active:scale-[0.98] sm:inline-flex"
            >
              <HeartHandshake className="h-4 w-4" strokeWidth={1.6} />
              <span>Donate</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-white/90 text-ink shadow-sm backdrop-blur-sm transition-colors duration-150 hover:bg-white sm:h-10 sm:w-auto sm:gap-2 sm:px-4"
            >
              <Menu className="h-4 w-4 sm:h-4 sm:w-4" strokeWidth={1.75} />
              <span className="hidden text-[13px] font-medium sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
