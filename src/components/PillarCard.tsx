export function PillarCard({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-card p-6 shadow-[0_1px_2px_rgba(26,25,22,0.04)] transition-[border-color,box-shadow] duration-200 hover:border-accent/35 hover:shadow-[0_8px_24px_rgba(26,25,22,0.06)]">
      <div>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-tint text-[13px] font-semibold text-accent tabular-nums">
          {Number(index)}
        </span>
        <h3 className="mt-4 font-serif text-[19px] font-medium leading-snug text-ink">
          {title}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.65] text-ink-secondary">
          {description}
        </p>
      </div>
    </div>
  );
}
