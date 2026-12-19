"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const STATEMENT =
  "Established in 2014 by social workers, SDF builds lasting village institutions led by women, farmers and communities across India.";

function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function ScrollStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "center 0.42"],
  });

  const words = STATEMENT.split(" ");

  return (
    <section
      ref={ref}
      className="bg-[#f4f1ea] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
          The Mission
        </p>
        <p className="font-serif text-[30px] font-medium leading-[1.22] tracking-[-0.015em] text-ink sm:text-[42px] lg:text-[48px]">
          {words.map((w, i) => {
            const start = i / words.length;
            const end = Math.min(1, start + 1.8 / words.length);
            return <Word key={`${w}-${i}`} word={w} range={[start, end]} progress={scrollYProgress} />;
          })}
        </p>
      </div>
    </section>
  );
}
