import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProgramArea } from "@/lib/content";

export function ProgrammeCard({ program }: { program: ProgramArea }) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-hairline bg-card p-2 shadow-[0_1px_2px_rgba(26,25,22,0.04)] transition-[border-color,background-color,box-shadow] duration-200 ease-unslop hover:border-accent/40 hover:shadow-[0_10px_28px_rgba(26,25,22,0.07)] active:scale-[0.99]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-raised">
        <img
          src={program.image.src}
          alt={program.image.alt}
          width={program.image.width}
          height={program.image.height}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-unslop group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="truncate text-[12px] font-medium text-earth">
            {program.microHeading}
          </p>
          <h3 className="mt-1.5 font-serif text-[20px] font-medium leading-snug text-ink group-hover:text-accent transition-colors duration-150">
            {program.name}
          </h3>
          <p className="mt-2 line-clamp-3 text-[14px] leading-[1.6] text-ink-secondary">
            {program.purpose}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
          <span className="text-[12px] text-ink-muted tabular-nums">
            {program.projects.length} initiatives
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent">
            <span>Explore</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 ease-unslop group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
