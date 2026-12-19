"use client";

import {
  PARTNERS_ROW_ONE,
  PARTNERS_ROW_TWO,
  type PartnerLogo,
} from "@/lib/partners";

function MarqueeRow({
  items,
  direction,
}: {
  items: PartnerLogo[];
  direction: "left" | "right";
}) {
  const repeated = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max gap-4 ${
          direction === "left" ? "marquee-left" : "marquee-right"
        }`}
      >
        {repeated.map((partner, idx) => (
          <div
            key={`${partner.slug}-${idx}`}
            title={partner.name}
            className="flex h-[108px] w-[196px] shrink-0 flex-col items-center justify-between rounded-2xl border border-hairline bg-white px-4 py-3 shadow-[0_3px_12px_rgba(30,33,28,0.04)] transition-shadow duration-200 hover:shadow-[0_8px_22px_rgba(30,33,28,0.08)]"
          >
            <div className="flex h-[58px] w-full items-center justify-center">
              <img
                src={partner.src}
                alt={partner.name}
                loading="eager"
                decoding="async"
                className="max-h-[52px] w-auto max-w-[148px] object-contain"
              />
            </div>
            <p className="w-full truncate text-center text-[11px] font-medium text-ink-secondary">
              {partner.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PartnersMarquee() {
  return (
    <div className="marquee-track space-y-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <MarqueeRow items={PARTNERS_ROW_ONE} direction="left" />
      <MarqueeRow items={PARTNERS_ROW_TWO} direction="right" />
    </div>
  );
}
