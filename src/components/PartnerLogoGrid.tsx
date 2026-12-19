import { getSiteData } from "@/lib/content";
import { PARTNERS_ROW_ONE, PARTNERS_ROW_TWO } from "@/lib/partners";

const FEATURED_LOGO_MAP: Record<string, string> = {
  srnf: "/images/partners/srnf.webp",
  ongc: "/images/partners/ongc.webp",
  "ongc-foundation": "/images/partners/ongc.webp",
};

export function PartnerLogoGrid() {
  const { partners } = getSiteData();
  const allLogos = [...PARTNERS_ROW_ONE, ...PARTNERS_ROW_TWO];

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {partners.map((partner) => {
          const logoSrc = FEATURED_LOGO_MAP[partner.id];
          return (
            <div
              key={partner.id}
              className="flex items-start gap-4 rounded-2xl border border-hairline bg-card p-6 shadow-[0_2px_10px_rgba(30,33,28,0.04)] transition-[border-color,box-shadow] duration-200 hover:border-accent/35 hover:shadow-[0_8px_24px_rgba(30,33,28,0.06)]"
            >
              <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl border border-hairline bg-white p-2">
                {logoSrc ? (
                  <img
                    src={logoSrc}
                    alt={partner.name}
                    className="max-h-12 w-auto object-contain"
                  />
                ) : (
                  <span className="font-serif text-[16px] font-medium text-accent">
                    {partner.name.slice(0, 3).toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <p className="text-[12px] font-medium text-earth">{partner.type}</p>
                <h3 className="mt-1 font-serif text-[20px] font-medium text-ink">
                  {partner.name}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-secondary">
                  {partner.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <h3 className="font-serif text-[22px] font-medium text-ink">
          All institutional partners &amp; supporters ({allLogos.length})
        </h3>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {allLogos.map((logo) => (
            <div
              key={logo.slug}
              className="flex h-[112px] flex-col items-center justify-between rounded-2xl border border-hairline bg-white px-4 py-3 shadow-[0_2px_8px_rgba(30,33,28,0.03)]"
            >
              <div className="flex h-[56px] w-full items-center justify-center">
                <img
                  src={logo.src}
                  alt={logo.name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[50px] w-auto max-w-[140px] object-contain"
                />
              </div>
              <p className="w-full truncate text-center text-[11px] font-medium text-ink-secondary">
                {logo.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
