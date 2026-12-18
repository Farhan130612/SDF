import { Building2 } from "lucide-react";
import { getSiteData } from "@/lib/content";

export function PartnerLogoGrid() {
  const { partners } = getSiteData();

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {partners.map((partner) => (
        <div
          key={partner.id}
          className="flex items-start gap-4 rounded-2xl border border-hairline bg-card p-6 shadow-[0_1px_2px_rgba(26,25,22,0.04)] transition-[border-color,box-shadow] duration-200 hover:border-accent/35 hover:shadow-[0_8px_24px_rgba(26,25,22,0.05)]"
        >
          {/* TODO: Replace placeholder emblem once official SVG/PNG partner logo is supplied by client */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
            <Building2 className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-[12px] font-medium text-accent">{partner.type}</p>
            <h3 className="mt-1 font-serif text-[20px] font-medium text-ink">
              {partner.name}
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-secondary">
              {partner.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
