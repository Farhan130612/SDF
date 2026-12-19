import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getSiteData } from "@/lib/content";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programmes", href: "/programs" },
  { label: "News", href: "/news" },
  { label: "Resources", href: "/resources" },
  { label: "Partner With Us", href: "/partner-with-us" },
  { label: "Contact", href: "/contact" },
  { label: "Donate", href: "/donate" },
];

export function Footer() {
  const site = getSiteData();
  const publicPhone = site.organisation.phones.find((p) => p.showPublicly);

  return (
    <footer className="bg-accent-dark text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link
              href="/"
              className="inline-block rounded-2xl bg-card px-4 py-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.16)]"
              aria-label="Sustainable Development Foundation Home"
            >
              <img
                src="/images/sdf-logo.png"
                alt={site.organisation.fullName}
                width={916}
                height={288}
                className="h-11 w-auto object-contain sm:h-12"
              />
            </Link>

            <p className="max-w-md font-serif text-[17px] leading-relaxed text-white/90">
              Empowering communities and sustaining the future through integrated development programmes across health, education, livelihoods and the environment.
            </p>

            <p className="max-w-md text-[12.5px] leading-relaxed text-white/65">
              {site.organisation.registrationLine}
            </p>
          </div>

          {/* Site Navigation moved cleanly from top bar into the Footer */}
          <nav aria-label="Footer navigation" className="md:col-span-3 space-y-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7cc4d9]">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px] text-white/85 md:grid-cols-1">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-150 hover:text-[#7cc4d9]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7cc4d9]">
              Contact
            </h2>
            <ul className="space-y-3 text-[14px] text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7cc4d9]" strokeWidth={1.6} />
                <span>{site.organisation.headquarters}</span>
              </li>
              {publicPhone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#7cc4d9]" strokeWidth={1.6} />
                  <a
                    href={`tel:${publicPhone.number.replace(/\s+/g, "")}`}
                    className="tabular-nums transition-colors duration-150 hover:text-white"
                  >
                    {publicPhone.number}
                  </a>
                </li>
              )}
              {site.organisation.emails.map((item) => (
                <li key={item.address} className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#7cc4d9]" strokeWidth={1.6} />
                  <a
                    href={`mailto:${item.address}`}
                    className="truncate transition-colors duration-150 hover:text-white"
                  >
                    {item.address}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href={site.organisation.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-white/20"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram {site.organisation.instagram.handle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-[13px] text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.organisation.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors duration-150 hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors duration-150 hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
