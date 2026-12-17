import { useEffect, useMemo, useRef, useState } from "react";

import { content } from "@/content/birthday";

import { prefersReducedMotion } from "./bits";

/** The main letter, typed out gently. `instant` shows it all at once. */
export function Letter({ instant, onDone }: { instant: boolean; onDone: () => void }) {
  // Split by real characters so emoji are never cut in half mid-typing.
  const paragraphs = useMemo(() => content.letter.paragraphs.map((p) => Array.from(p)), []);
  const total = useMemo(() => paragraphs.reduce((n, p) => n + p.length, 0), [paragraphs]);

  const [count, setCount] = useState(instant ? total : 0);
  const done = count >= total;

  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (done) return;
    if (prefersReducedMotion()) {
      setCount(total);
      return;
    }
    let timer: number | undefined;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => setCount((c) => Math.min(total, c + 1)), 26);
    }, 700);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [done, total]);

  useEffect(() => {
    if (done) onDoneRef.current();
  }, [done]);

  let used = 0;
  return (
    <article className="relative mx-auto w-full max-w-xl rounded-[2rem] border border-card bg-card px-7 py-10 shadow-soft sm:px-12 sm:py-14">
      <div className="absolute inset-x-8 top-3 h-px bg-rosegold/30" aria-hidden />
      <h3 className="font-script text-5xl text-primary">{content.letter.greeting}</h3>

      <div className="mt-6 space-y-5 font-display text-[1.2rem] leading-[1.75] text-foreground sm:text-[1.3rem]">
        {paragraphs.map((chars, i) => {
          const shown = Math.max(0, Math.min(chars.length, count - used));
          used += chars.length;
          return (
            <p key={i}>
              <span>{chars.slice(0, shown).join("")}</span>
              <span aria-hidden className="opacity-0">
                {chars.slice(shown).join("")}
              </span>
            </p>
          );
        })}
      </div>

      <div
        className="mt-9 text-right transition-opacity duration-1000"
        style={{ opacity: done ? 1 : 0 }}
      >
        <p className="font-display text-lg italic text-muted-foreground">{content.letter.signOff}</p>
        <p className="mt-1 font-script text-5xl text-primary">{content.fromName}</p>
      </div>

      {!done && (
        <button
          type="button"
          onClick={() => setCount(total)}
          className="absolute bottom-4 left-7 font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground underline-offset-4 outline-hidden hover:underline focus-visible:underline sm:left-12"
        >
          {content.letter.skip} ›
        </button>
      )}
    </article>
  );
}
