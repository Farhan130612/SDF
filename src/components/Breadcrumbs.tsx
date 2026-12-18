import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-muted">
        <li>
          <Link href="/" className="hover:text-ink transition-colors duration-150">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
            {item.href ? (
              <Link href={item.href} className="hover:text-ink transition-colors duration-150">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-ink-secondary">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
