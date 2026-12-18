import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getProgramsData, getSiteData } from "@/lib/content";

export function Footer() {
  const site = getSiteData();
  const { programs } = getProgramsData();
  const publicPhone = site.organisation.phones.find((p) => p.showPublicly);

  return (
    <footer className="border-t border-hairline bg-card">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block" aria-label="Sustainable Development Foundation Home">
              <img
                src="/images/sdf-logo.png"
                alt={site.organisation.fullName}
                width={916}
                height={288}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-[12px] font-medium text-ink-muted">
              Established {site.organisation.foundedYear} · New Delhi
            </p>
            <p className="max-w-sm text-[14px] leading-relaxed text-ink-secondary">
              {site.organisation.type} working for poverty alleviation and sustainable development, with a special focus on women.
            </p>
            <p className="max-w-sm text-[12px] leading-relaxed text-ink-muted">
              {site.organisation.registrationLine}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-[14px] font-semibold text-ink">Organisation</h2>
            <ul className="space-y-2 text-[14px] text-ink-secondary">
              <li>
                <Link href="/about" className="hover:text-ink transition-colors duration-150">
                  Who we are
                </Link>
              </li>
              <li>
                <Link href="/about/approach" className="hover:text-ink transition-colors duration-150">
                  Our approach
                </Link>
              </li>
              <li>
                <Link href="/about/partners" className="hover:text-ink transition-colors duration-150">
                  Our partners
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-ink transition-colors duration-150">
                  Latest news
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-ink transition-colors duration-150">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/about/gallery" className="hover:text-ink transition-colors duration-150">
                  Our gallery
                </Link>
              </li>
              <li>
                <Link href="/partner-with-us" className="hover:text-ink transition-colors duration-150">
                  Partner with us
                </Link>
              </li>
              <li>
                <Link href="/get-involved" className="hover:text-ink transition-colors duration-150">
                  Get involved
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-[14px] font-semibold text-ink">Programmes</h2>
            <ul className="space-y-2 text-[14px] text-ink-secondary">
              {programs.map((prog) => (
                <li key={prog.slug}>
                  <Link
                    href={`/programs/${prog.slug}`}
                    className="hover:text-ink transition-colors duration-150"
                  >
                    {prog.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-[14px] font-semibold text-ink">Contact</h2>
            <ul className="space-y-3 text-[14px] text-ink-secondary">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                <span>{site.organisation.headquarters}</span>
              </li>
              {publicPhone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                  <a
                    href={`tel:${publicPhone.number.replace(/\s+/g, "")}`}
                    className="tabular-nums hover:text-ink transition-colors duration-150"
                  >
                    {publicPhone.number}
                  </a>
                </li>
              )}
              {site.organisation.emails.map((item) => (
                <li key={item.address} className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                  <a
                    href={`mailto:${item.address}`}
                    className="truncate hover:text-ink transition-colors duration-150"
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
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-hairline bg-page px-3 text-[13px] font-medium text-ink-secondary transition-colors duration-150 hover:bg-raised hover:text-ink"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-accent"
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

        <div className="mt-12 flex flex-col gap-4 border-t border-hairline pt-6 text-[13px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.organisation.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-ink transition-colors duration-150">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:text-ink transition-colors duration-150">
              Terms of use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
