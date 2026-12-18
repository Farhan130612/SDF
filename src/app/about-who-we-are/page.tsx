"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LegacyAboutRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/about");
  }, [router]);

  return (
    <section className="mx-auto max-w-[960px] px-4 py-20 text-center">
      <meta httpEquiv="refresh" content="0;url=/about" />
      <p className="text-[15px] text-ink-secondary">
        Redirecting to{" "}
        <Link href="/about" className="font-medium text-accent underline">
          Who we are
        </Link>
        ...
      </p>
    </section>
  );
}
