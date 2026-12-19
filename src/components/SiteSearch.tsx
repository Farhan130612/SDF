"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { getNewsGalleryData, getProgramsData } from "@/lib/content";

type SearchEntry = {
  title: string;
  subtitle: string;
  category: "Page" | "Programme" | "Initiative" | "News";
  href: string;
  keywords: string;
};

export function SiteSearch({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<SearchEntry[]>(() => {
    const { programs } = getProgramsData();
    const { news } = getNewsGalleryData();

    const staticPages: SearchEntry[] = [
      {
        title: "Home",
        subtitle: "Overview of SDF programmes, impact and regional work",
        category: "Page",
        href: "/",
        keywords: "home landing overview sdf trust delhi",
      },
      {
        title: "Who we are",
        subtitle: "History since 2014, mission, vision and trust registration",
        category: "Page",
        href: "/about",
        keywords: "about who we are mission vision 2014 trust registration 1882 history",
      },
      {
        title: "Our approach",
        subtitle: "Four core pillars and 5-stage field implementation cycle",
        category: "Page",
        href: "/about/approach",
        keywords: "approach methodology pillars cbo village institutions lifecycle",
      },
      {
        title: "Our partners",
        subtitle: "SRNF, ONGC Foundation and institutional collaborations",
        category: "Page",
        href: "/about/partners",
        keywords: "partners srnf ongc foundation csr donors supporters",
      },
      {
        title: "Our gallery",
        subtitle: "Field photographs across programmes",
        category: "Page",
        href: "/about/gallery",
        keywords: "gallery photos images pictures field archive",
      },
      {
        title: "All programmes",
        subtitle: "Overview of all 8 thematic development sectors",
        category: "Page",
        href: "/programs",
        keywords: "programmes programs sectors themes shaping better futures",
      },
      {
        title: "Partner with us",
        subtitle: "CSR scope planner, due diligence documents and enquiry",
        category: "Page",
        href: "/partner-with-us",
        keywords: "partner csr corporate foundation government grant proposal",
      },
      {
        title: "Donate to SDF Trust",
        subtitle: "Enter amount, donor details and proceed to payment screen",
        category: "Page",
        href: "/donate",
        keywords: "donate payment gateway upi card 80g receipt contribute support amount",
      },
      {
        title: "Get involved: Volunteer & Careers",
        subtitle: "Volunteer in the field, or send a CV to hr@sdftrust.org",
        category: "Page",
        href: "/get-involved",
        keywords: "volunteer careers jobs hr cv join",
      },
      {
        title: "Resources and publications",
        subtitle: "Request annual reports, brochures and governance records",
        category: "Page",
        href: "/resources",
        keywords: "resources publications pdf reports financials brochures",
      },
      {
        title: "Latest news",
        subtitle: "Training milestones and field updates",
        category: "Page",
        href: "/news",
        keywords: "news updates events mirzapur iti",
      },
      {
        title: "Contact SDF",
        subtitle: "Dwarka Sector-15 New Delhi address, phone and emails",
        category: "Page",
        href: "/contact",
        keywords: "contact address dwarka delhi phone email map chairman",
      },
    ];

    const programEntries: SearchEntry[] = programs.map((p) => ({
      title: p.name,
      subtitle: `${p.microHeading} · ${p.projects.length} initiatives`,
      category: "Programme",
      href: `/programs/${p.slug}`,
      keywords: `${p.name} ${p.microHeading} ${p.purpose} ${p.slug}`,
    }));

    const projectEntries: SearchEntry[] = programs.flatMap((p) =>
      p.projects.map((proj) => ({
        title: proj.title,
        subtitle: `${p.name}${proj.location ? ` · ${proj.location}` : ""}`,
        category: "Initiative" as const,
        href: `/programs/${p.slug}`,
        keywords: `${proj.title} ${proj.location} ${proj.description} ${p.name}`,
      }))
    );

    const newsEntries: SearchEntry[] = news.map((n) => ({
      title: n.title,
      subtitle: `${n.displayDate}${n.location ? ` · ${n.location}` : ""}`,
      category: "News",
      href: `/news/${n.slug}`,
      keywords: `${n.title} ${n.summary} ${n.location ?? ""} ${n.program}`,
    }));

    return [...staticPages, ...programEntries, ...newsEntries, ...projectEntries];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 6);
    const terms = q.split(/\s+/).filter(Boolean);
    return entries
      .filter((entry) => {
        const haystack = `${entry.title} ${entry.subtitle} ${entry.keywords}`.toLowerCase();
        return terms.every((t) => haystack.includes(t));
      })
      .slice(0, 8);
  }, [entries, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleShortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    }
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleShortcut);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  function navigateTo(href: string) {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    router.push(href);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter")) {
      setOpen(true);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) =>
        results.length ? (i - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter" && results[activeIdx]) {
      e.preventDefault();
      navigateTo(results[activeIdx].href);
    }
  }

  return (
    <div ref={containerRef} className={`relative ${mobile ? "w-full" : "w-36 xl:w-48"}`}>
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-ink-muted"
          strokeWidth={1.5}
        />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={open}
          aria-label="Search site pages and programmes"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search"
          className="h-9 w-full rounded-lg border border-hairline-strong bg-page pl-9 pr-8 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-accent focus:bg-card focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-2 rounded p-1 text-ink-muted hover:text-ink"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {open && (
        <div
          role="listbox"
          aria-label="Search results"
          className={`${
            mobile
              ? "mt-2 w-full"
              : "absolute right-0 top-full mt-2 w-[360px]"
          } z-50 overflow-hidden rounded-xl border border-hairline bg-card p-1.5 shadow-[0_16px_40px_rgba(26,25,22,0.14)]`}
        >
          <div className="px-2.5 py-1.5 text-[11px] font-medium text-ink-muted">
            {query.trim()
              ? `${results.length} ${results.length === 1 ? "match" : "matches"}`
              : "Quick destinations"}
          </div>

          {results.length === 0 ? (
            <div className="px-3 py-4 text-[13px] text-ink-secondary">
              No matching pages or initiatives found. Try &ldquo;health&rdquo;, &ldquo;ASHA&rdquo;, &ldquo;Goa&rdquo;, &ldquo;CSR&rdquo;, or &ldquo;donate&rdquo;.
            </div>
          ) : (
            <ul className="max-h-80 overflow-y-auto space-y-0.5">
              {results.map((item, idx) => {
                const selected = idx === activeIdx;
                return (
                  <li key={`${item.category}-${item.title}-${idx}`}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => navigateTo(item.href)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors duration-100 ${
                        selected ? "bg-accent-tint text-accent" : "hover:bg-raised"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-ink">
                          {item.title}
                        </p>
                        <p className="truncate text-[12px] text-ink-muted">
                          {item.category} · {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 ${
                          selected ? "text-accent" : "text-ink-muted"
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
