import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-2 text-[13px] font-medium text-accent">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-[28px] font-medium leading-[1.16] tracking-[-0.015em] text-ink sm:text-[34px]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-[15px] leading-[1.65] text-ink-secondary">
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-lg border border-hairline bg-card px-4 text-[14px] font-medium text-ink transition-colors duration-150 ease-unslop hover:bg-raised sm:self-auto"
        >
          <span>{action.label}</span>
          <ArrowRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
        </Link>
      )}
    </div>
  );
}
