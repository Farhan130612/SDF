"use client";

const ROW_ONE = [
  "ONGC Foundation",
  "Sustainable Resources for Nature Foundation",
  "Ministry of Jal Shakti",
  "NTPC Limited",
  "GAIL (India) Limited",
  "Indian Oil Corporation Ltd.",
  "Escorts Kubota Limited",
  "Agriculture Skill Council of India",
];

const ROW_TWO = [
  "Coal India Limited",
  "Mahanadi Coalfields Limited",
  "Western Coalfields Limited",
  "Government of Haryana",
  "Government of NCT of Delhi",
  "Department of Women & Child Development",
  "State Bank of India",
  "DC (Handicrafts) Ministry of Textiles",
];

function MarqueeRow({
  items,
  direction,
}: {
  items: string[];
  direction: "left" | "right";
}) {
  const repeated = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max gap-3.5 ${
          direction === "left" ? "marquee-left" : "marquee-right"
        }`}
      >
        {repeated.map((name, idx) => (
          <div
            key={`${name}-${idx}`}
            className="flex h-14 shrink-0 items-center justify-center rounded-xl border border-hairline bg-card px-5 text-[13.5px] font-medium text-ink shadow-[0_2px_8px_rgba(17,24,21,0.03)] whitespace-nowrap"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PartnersMarquee() {
  return (
    <div className="marquee-track space-y-3.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <MarqueeRow items={ROW_ONE} direction="left" />
      <MarqueeRow items={ROW_TWO} direction="right" />
    </div>
  );
}
