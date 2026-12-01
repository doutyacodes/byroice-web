"use client";

import { motion } from "framer-motion";

/** An endlessly scrolling row of words, separated by small dots. */
export default function Ticker({ words, className = "" }: { words: string[]; className?: string }) {
  // Two copies side by side; moving left by exactly one copy loops seamlessly.
  const row = [...words, ...words];

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-label={words.join(", ")}>
      <motion.div
        aria-hidden="true"
        className="inline-flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {row.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center">
            <span className="px-8 font-extralight uppercase tracking-[0.06em]">{word}</span>
            <span className="h-2 w-2 rounded-full bg-current opacity-40" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
