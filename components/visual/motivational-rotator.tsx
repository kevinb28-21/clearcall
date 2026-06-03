"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { motivationalLines } from "@/lib/copy";

export function MotivationalRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % motivationalLines.length);
    }, 5200);
    return () => clearInterval(id);
  }, []);

  const current = motivationalLines[index];

  return (
    <div className="relative min-h-[120px]">
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={index}
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl font-semibold leading-snug text-stone-100 md:text-3xl"
        >
          &ldquo;{current.line}&rdquo;
        </motion.blockquote>
      </AnimatePresence>
      <motion.p
        key={`author-${index}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-4 font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500"
      >
        {current.author}
      </motion.p>
    </div>
  );
}
