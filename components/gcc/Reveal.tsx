"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

/** Fades and lifts its content into place when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Small uppercase section label, e.g. "OUR CAPABILITIES". */
export function SectionLabel({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={`text-[12px] font-bold uppercase tracking-[0.2em] ${
        tone === "light" ? "text-white/70" : "text-black/60"
      }`}
    >
      {children}
    </p>
  );
}

function LineWord({
  word,
  wordIdx,
  progress,
  lineIdx,
  totalLines,
}: {
  word: string;
  wordIdx: number;
  progress: MotionValue<number>;
  lineIdx: number;
  totalLines: number;
}) {
  const safeTotal = Math.max(totalLines, 1);
  const start = lineIdx / safeTotal;
  const end = (lineIdx + 1) / safeTotal;
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  // Regular trailing space preserves natural wrapping, selection, and screen-reader flow.
  return (
    <>
      <motion.span data-word-idx={wordIdx} style={{ opacity }} className="inline">
        {word}
      </motion.span>{" "}
    </>
  );
}

interface ScrollRevealTextProps {
  text?: string;
  paragraphs?: string[];
  className?: string;
  paragraphClassName?: string;
}

/**
 * Scroll-illuminated statement that measures actual wrapped lines and lights
 * them strictly sequentially line by line from top to bottom.
 */
export function ScrollRevealText({
  text,
  paragraphs,
  className = "",
  paragraphClassName = "",
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.88", "end 0.58"],
  });

  const blocks = useMemo(
    () => (paragraphs && paragraphs.length > 0 ? paragraphs : text ? [text] : []),
    [paragraphs, text],
  );

  const wordBlocks = useMemo(() => {
    let cursor = 0;
    return blocks.map((block) =>
      block
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ word, idx: cursor++ })),
    );
  }, [blocks]);

  const totalWords = useMemo(
    () => wordBlocks.reduce((sum, words) => sum + words.length, 0),
    [wordBlocks],
  );

  const [lineLayout, setLineLayout] = useState<{
    wordToLine: number[];
    totalLines: number;
  } | null>(null);

  const measureLines = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const wordEls = container.querySelectorAll<HTMLElement>("[data-word-idx]");
    if (wordEls.length === 0) return;

    const wordToLine: number[] = [];
    let currentLineTop: number | null = null;
    let currentLine = -1;

    wordEls.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (currentLineTop === null || Math.abs(top - currentLineTop) > 8) {
        currentLine += 1;
        currentLineTop = top;
      }
      const idx = Number(el.dataset.wordIdx);
      wordToLine[idx] = currentLine;
    });

    const totalLines = currentLine + 1;
    setLineLayout((prev) => {
      if (
        prev &&
        prev.totalLines === totalLines &&
        prev.wordToLine.length === wordToLine.length &&
        prev.wordToLine.every((v, i) => v === wordToLine[i])
      ) {
        return prev;
      }
      return { wordToLine, totalLines };
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rafId = requestAnimationFrame(() => measureLines());
    const observer = new ResizeObserver(() => measureLines());
    observer.observe(container);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measureLines();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [measureLines, wordBlocks]);

  const isMultiParagraph = Boolean(paragraphs && paragraphs.length > 0);
  const resolvedParagraphClass = isMultiParagraph
    ? paragraphClassName
    : className;

  return (
    <div ref={containerRef} className={isMultiParagraph ? className : undefined}>
      {wordBlocks.map((words, blockIdx) => (
        <p key={blocks[blockIdx]} className={resolvedParagraphClass}>
          {words.map(({ word, idx }) => {
            const lineIdx = lineLayout?.wordToLine[idx] ?? idx;
            const totalLines = lineLayout?.totalLines ?? Math.max(totalWords, 1);
            return (
              <LineWord
                key={`${blockIdx}-${idx}`}
                word={word}
                wordIdx={idx}
                progress={scrollYProgress}
                lineIdx={lineIdx}
                totalLines={totalLines}
              />
            );
          })}
        </p>
      ))}
    </div>
  );
}
