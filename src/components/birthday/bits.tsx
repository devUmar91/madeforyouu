import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

export function SoftButton({
  className,
  variant = "rose",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "rose" | "ghost" }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 font-sans text-[15px] font-normal tracking-wide outline-hidden transition-transform duration-200 focus-visible:ring-3 focus-visible:ring-ring active:scale-95",
        variant === "rose"
          ? "bg-primary text-primary-foreground shadow-soft"
          : "border border-rosegold/50 bg-card/70 text-foreground",
        className,
      )}
    />
  );
}

/** Fades its children up the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", seen && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A small message bubble at the bottom of the screen for cute tap reactions. */
export function useWhisper() {
  const [whisper, setWhisper] = useState<{ id: number; text: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const say = useCallback((text: string) => {
    window.clearTimeout(timer.current);
    setWhisper({ id: Date.now(), text });
    timer.current = window.setTimeout(() => setWhisper(null), 2800);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const bubble = (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-[80] flex justify-center px-6"
    >
      {whisper && (
        <div
          key={whisper.id}
          className="fade-up rounded-full border border-card bg-card/90 px-5 py-2.5 text-center text-sm text-foreground shadow-soft backdrop-blur-md"
        >
          {whisper.text}
        </div>
      )}
    </div>
  );

  return { say, bubble };
}
