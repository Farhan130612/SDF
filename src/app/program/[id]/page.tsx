import Link from "next/link";
import { notFound } from "next/navigation";
import { getProgramsData } from "@/lib/content";
import { LegacyRedirectClient } from "./RedirectClient";

const ID_MAP: Record<string, string> = {
  "10": "/programs/health",
  "11": "/programs/agriculture",
  "12": "/programs/education",
  "13": "/programs/livelihood",
  "14": "/programs/gender", // NOTE: Legacy ID 14 & 16 unverified; confirm with client
  "15": "/programs/environment",
  "16": "/programs/cbo",
  "17": "/programs/water-and-sanitation",
};

export function generateStaticParams() {
  const { programs } = getProgramsData();
  return programs.map((p) => ({ id: p.legacyId }));
}

export default async function LegacyProgramRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const target = ID_MAP[id];
  if (!target) notFound();

  return (
    <section className="mx-auto max-w-[960px] px-4 py-20 text-center">
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <LegacyRedirectClient target={target} />
      <p className="text-[15px] text-ink-secondary">
        Redirecting to{" "}
        <Link href={target} className="font-medium text-accent underline">
          {target}
        </Link>
        ...
      </p>
    </section>
  );
}
