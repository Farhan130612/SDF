import { getImpactData } from "@/lib/content";

export function TrustStrip() {
  const { trustStrip } = getImpactData();

  return (
    <section
      aria-label="Institutional credentials"
      className="border-y border-hairline bg-card"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {trustStrip.map((item) => (
            <div key={item.label} className="px-0 py-5 sm:px-4 lg:px-5">
              <dt className="text-[12px] font-medium text-ink-muted">
                {item.label}
              </dt>
              <dd className="mt-1 text-[15px] font-semibold text-ink tabular-nums">
                {item.value}
              </dd>
              <dd className="mt-0.5 text-[13px] leading-snug text-ink-secondary">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
