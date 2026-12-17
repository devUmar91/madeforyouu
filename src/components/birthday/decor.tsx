import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import floralCorner from "@/assets/floral_corner.webp.asset.json";
import { cn } from "@/lib/utils";

/** Stable pseudo-random number in [0, 1) so server and browser draw the same scene. */
export function rand(i: number, salt = 1): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const vars = (v: Record<string, string>) => v as CSSProperties;

const PETAL_TONES: ReadonlyArray<readonly [string, string]> = [
  ["var(--blush)", "var(--blush-deep)"],
  ["var(--card)", "var(--blush)"],
  ["var(--lavender)", "var(--blush)"],
];

function Petal({ i, salt, once }: { i: number; salt: number; once: boolean }) {
  const tone = PETAL_TONES[i % PETAL_TONES.length] ?? ["var(--blush)", "var(--blush-deep)"];
  const dur = once ? 4.5 + rand(i, salt) * 3 : 11 + rand(i, salt) * 9;
  const delay = once ? rand(i, salt + 3) * 1.8 : -rand(i, salt + 3) * 20;
  return (
    <span
      className={cn("petal", once && "petal-once")}
      style={vars({
        "--left": `${(rand(i, salt + 1) * 100).toFixed(1)}%`,
        "--size": `${(11 + rand(i, salt + 2) * 9).toFixed(0)}px`,
        "--drift": `${((rand(i, salt + 4) - 0.5) * 30).toFixed(1)}vw`,
        "--dur": `${dur.toFixed(1)}s`,
        "--delay": `${delay.toFixed(1)}s`,
        "--petal-a": tone[0],
        "--petal-b": tone[1],
      })}
    />
  );
}

/** A handful of petals drifting down, forever. Deliberately few. */
export function AmbientPetals({ count = 9 }: { count?: number }) {
  return (
    <div
      aria-hidden
      className="motion-decor pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {Array.from({ length: count }, (_, i) => (
        <Petal key={i} i={i} salt={7} once={false} />
      ))}
    </div>
  );
}

/** One generous shower of petals that clears itself away. */
export function PetalBurst({ burstKey }: { burstKey: number }) {
  const [live, setLive] = useState(burstKey);
  useEffect(() => {
    if (burstKey === 0) return;
    setLive(burstKey);
    const t = window.setTimeout(() => setLive(0), 9500);
    return () => window.clearTimeout(t);
  }, [burstKey]);

  if (burstKey === 0 || live !== burstKey) return null;
  return (
    <div
      key={burstKey}
      aria-hidden
      className="motion-decor pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      {Array.from({ length: 26 }, (_, i) => (
        <Petal key={i} i={i} salt={burstKey + 20} once />
      ))}
    </div>
  );
}

const CONFETTI_COLORS = [
  "var(--blush-deep)",
  "var(--lavender)",
  "var(--rosegold)",
  "var(--blush)",
  "var(--lavender-deep)",
  "var(--candle)",
];

/** A single confetti pop from the middle of the screen. */
export function Confetti({ burstKey }: { burstKey: number }) {
  const [live, setLive] = useState(burstKey);
  useEffect(() => {
    if (burstKey === 0) return;
    setLive(burstKey);
    const t = window.setTimeout(() => setLive(0), 3600);
    return () => window.clearTimeout(t);
  }, [burstKey]);

  if (burstKey === 0 || live !== burstKey) return null;
  return (
    <div
      key={burstKey}
      aria-hidden
      className="motion-decor pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      {Array.from({ length: 38 }, (_, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            ...vars({
              "--tx": `${((rand(i, burstKey) - 0.5) * 92).toFixed(1)}vw`,
              "--ty": `${(-8 - rand(i, burstKey + 1) * 38).toFixed(1)}vh`,
              "--rot": `${(rand(i, burstKey + 2) * 360 - 180).toFixed(0)}deg`,
              "--delay": `${(rand(i, burstKey + 3) * 0.25).toFixed(2)}s`,
            }),
            background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            borderRadius: i % 3 === 0 ? "50%" : "2px",
            width: i % 3 === 0 ? 9 : 8,
            height: i % 3 === 0 ? 9 : 14,
          }}
        />
      ))}
    </div>
  );
}

export function FloralCorner({ className, eager }: { className?: string; eager?: boolean }) {
  return (
    <img
      src={floralCorner.url}
      alt=""
      aria-hidden
      width={900}
      height={1350}
      loading={eager ? "eager" : "lazy"}
      {...(eager ? { fetchPriority: "high" as const } : {})}
      className={cn("pointer-events-none absolute select-none mix-blend-multiply", className)}
    />
  );
}

export function Butterfly({ className, tone = "lavender" }: { className?: string; tone?: "lavender" | "blush" }) {
  const fill = tone === "lavender" ? "fill-lavender" : "fill-blush-deep";
  return (
    <div aria-hidden className={cn("motion-decor butterfly pointer-events-none absolute", className)}>
      <svg viewBox="0 0 40 32" className="butterfly-wings h-7 w-9">
        <path className={cn(fill, "opacity-90")} d="M20 16C14 2 2 2 3 12c1 7 10 7 17 4z" />
        <path className={cn(fill, "opacity-90")} d="M20 16C26 2 38 2 37 12c-1 7-10 7-17 4z" />
        <path className={cn(fill, "opacity-70")} d="M20 16c-6 3-11 6-9 11 3 4 8-2 9-11z" />
        <path className={cn(fill, "opacity-70")} d="M20 16c6 3 11 6 9 11-3 4-8-2-9-11z" />
        <path className="fill-rosegold" d="M19.2 9h1.6v15h-1.6z" />
      </svg>
    </div>
  );
}

export function FloatingHearts({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("motion-decor pointer-events-none absolute inset-x-0", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className="heart-float absolute text-blush-deep"
          style={{
            left: `${12 + i * 19}%`,
            fontSize: 12 + (i % 3) * 5,
            ...vars({
              "--dur": `${6 + (i % 3) * 1.5}s`,
              "--delay": `${i * 1.3}s`,
              "--drift": `${(i % 2 === 0 ? 1 : -1) * 14}px`,
            }),
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("fill-rosegold", className)}>
      <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.800-11.100 5.400-12 12-.9-6.600-4.500-10.200-12-12C7.500 10.200 11.100 6.600 12 0z" />
    </svg>
  );
}

export function Divider({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3 text-rosegold" aria-hidden>
      <span className="h-px w-12 bg-rosegold/50" />
      {children ?? <Sparkle className="h-3 w-3" />}
      <span className="h-px w-12 bg-rosegold/50" />
    </div>
  );
}

const BALLOON_FILLS = ["fill-blush", "fill-lavender", "fill-card", "fill-blush-deep", "fill-lavender"];

export function Balloon({
  index,
  className,
  onPop,
}: {
  index: number;
  className?: string;
  onPop: () => void;
}) {
  const [popped, setPopped] = useState(false);
  return (
    <div
      className={cn("motion-decor balloon-rise absolute", className)}
      style={vars({ "--delay": `${0.2 + index * 0.25}s` })}
    >
      <button
        type="button"
        aria-label="Pop this balloon"
        disabled={popped}
        onClick={() => {
          setPopped(true);
          onPop();
        }}
        className={cn("balloon-bob block outline-hidden", popped && "pointer-events-none")}
        style={{
          ...vars({ "--dur": `${3.6 + index * 0.5}s` }),
          ...(popped ? { opacity: 0, transform: "scale(1.5)", animation: "none" } : {}),
        }}
      >
        <svg viewBox="0 0 60 130" className="h-28 w-14 sm:h-36 sm:w-16">
          <path d="M30 76c-2 16 6 26 0 52" className="fill-none stroke-rosegold/70" strokeWidth="1" />
          <ellipse
            cx="30"
            cy="38"
            rx="26"
            ry="34"
            className={cn(BALLOON_FILLS[index % BALLOON_FILLS.length], "stroke-rosegold/40")}
            strokeWidth="1"
          />
          <path d="M26 72h8l-4 7z" className={BALLOON_FILLS[index % BALLOON_FILLS.length]} />
          <ellipse cx="20" cy="24" rx="5" ry="9" className="fill-card opacity-60" transform="rotate(-24 20 24)" />
        </svg>
      </button>
    </div>
  );
}

export function Cake({ lit }: { lit: boolean }) {
  const scallop = (w: number, d: number, n: number) => `q${-w / 2} ${d} ${-w} 0 `.repeat(n);
  return (
    <svg viewBox="0 0 220 214" className="h-auto w-48 sm:w-56" role="img" aria-label="Birthday cake">
      <ellipse cx="110" cy="198" rx="96" ry="9" className="fill-rosegold/35" />
      {/* bottom tier */}
      <rect x="30" y="128" width="160" height="68" rx="14" className="fill-card stroke-blush-deep/50" />
      <path d={`M30 144q0-16 16-16h128q16 0 16 16v8${scallop(20, 15, 8)}z`} className="fill-blush" />
      {[58, 90, 122, 154].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 176) scale(0.5)`}
          d="M8 14C-2 7 0 0 4 0c2 0 3 1 4 3 1-2 2-3 4-3 4 0 6 7-4 14z"
          className="fill-blush-deep/70"
        />
      ))}
      {/* top tier */}
      <rect x="58" y="80" width="104" height="56" rx="12" className="fill-lavender stroke-lavender-deep/30" />
      <path d={`M58 94q0-14 14-14h76q14 0 14 14v7${scallop(13, 12, 8)}z`} className="fill-card" />
      {[78, 110, 142].map((x) => (
        <circle key={x} cx={x} cy="122" r="2.5" className="fill-rosegold/80" />
      ))}
      {/* candles */}
      {[86, 110, 134].map((x, i) => (
        <g key={x}>
          <rect x={x - 3} y="52" width="6" height="30" rx="3" className="fill-rosegold" />
          <line x1={x} y1="52" x2={x} y2="47" className="stroke-foreground/50" strokeWidth="1" />
          <g style={{ opacity: lit ? 1 : 0, transition: "opacity .5s ease" }}>
            <circle cx={x} cy="38" r="13" className="fill-candle/25" />
            <path
              className="cake-flame fill-candle"
              style={{ animationDelay: `${i * 0.2}s` }}
              d={`M${x} 26c5 7 6 11 6 14a6 6 0 0 1-12 0c0-3 1-7 6-14z`}
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
