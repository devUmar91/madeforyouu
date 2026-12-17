import { useEffect, useRef, useState } from "react";

import { content } from "@/content/birthday";
import { cn } from "@/lib/utils";

import { Reveal, SoftButton } from "./bits";
import {
  AmbientPetals,
  Balloon,
  Butterfly,
  Cake,
  Confetti,
  Divider,
  FloatingHearts,
  FloralCorner,
  PetalBurst,
  Sparkle,
} from "./decor";
import { GIFT_IDS, Gifts, type GiftId } from "./Gifts";
import { Letter } from "./Letter";

function useScrollTo(active: boolean, skip: boolean) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!active || skip) return;
    const t = window.setTimeout(
      () => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
    return () => window.clearTimeout(t);
  }, [active, skip]);
  return ref;
}

export function MainStage({
  returning,
  say,
  onReplay,
}: {
  /** On a return visit everything is already unwrapped and nothing is re-typed. */
  returning: boolean;
  say: (text: string) => void;
  onReplay: () => void;
}) {
  const c = content.celebration;

  const [confetti, setConfetti] = useState(0);
  const [petals, setPetals] = useState(0);
  const [candlesLit, setCandlesLit] = useState(true);
  const [pops, setPops] = useState(0);

  const [letterOpen, setLetterOpen] = useState(returning);
  const [letterDone, setLetterDone] = useState(returning);
  const [giftsOpen, setGiftsOpen] = useState(returning);
  const [opened, setOpened] = useState<ReadonlySet<GiftId>>(new Set());
  const [finale, setFinale] = useState(false);
  const [heartTaps, setHeartTaps] = useState(0);

  const letterRef = useScrollTo(letterOpen, returning);
  const giftsRef = useScrollTo(giftsOpen, returning);
  const finaleRef = useScrollTo(finale, false);

  // The celebration starts with one confetti pop.
  useEffect(() => {
    const t = window.setTimeout(() => setConfetti(1), 350);
    return () => window.clearTimeout(t);
  }, []);

  const finaleUnlocked = returning || opened.size === GIFT_IDS.length;

  const openGift = (id: GiftId) => {
    setOpened((prev) => new Set(prev).add(id));
    if (id === "bouquet") setPetals((n) => n + 1);
  };

  const popBalloon = () => {
    say(c.balloonPops[Math.min(pops, c.balloonPops.length - 1)] ?? "Pop! 🎈");
    setPops((n) => n + 1);
  };

  const tapCake = () => {
    if (candlesLit) {
      setCandlesLit(false);
      say(c.cakeWished);
    } else {
      setCandlesLit(true);
    }
  };

  return (
    <main className="relative overflow-hidden">
      <AmbientPetals />
      <Confetti burstKey={confetti} />
      <PetalBurst burstKey={petals} />

      {/* ---------- Celebration ---------- */}
      <section className="relative flex min-h-dvh flex-col items-center justify-center px-6 pb-16 pt-24 text-center">
        <FloralCorner eager className="-left-12 -top-10 w-56 opacity-80 sm:w-72 lg:w-96" />

        <Balloon index={0} onPop={popBalloon} className="left-[3%] top-[30%] sm:left-[9%]" />
        <Balloon index={1} onPop={popBalloon} className="right-[2%] top-[12%] sm:right-[10%]" />
        <Balloon index={2} onPop={popBalloon} className="right-[14%] top-[44%] hidden sm:block lg:right-[20%]" />
        <Balloon index={3} onPop={popBalloon} className="left-[18%] top-[52%] hidden lg:block" />
        <Butterfly className="left-[16%] top-[16%] sm:left-[28%]" />

        <div className="relative z-20">
          <p
            className="fade-up font-sans text-xs uppercase tracking-[0.4em] text-lavender-deep"
            style={{ animationDelay: "0.2s" }}
          >
            {content.birthdayLabel}
          </p>
          <h1 className="mt-5">
            <span
              className="fade-up block font-display text-5xl font-medium leading-none text-foreground sm:text-7xl"
              style={{ animationDelay: "0.45s" }}
            >
              {c.heading}
            </span>
            <span
              className="fade-up -mt-1 block font-script text-[5.5rem] leading-[1.15] text-primary sm:text-[9rem]"
              style={{ animationDelay: "0.8s" }}
            >
              {content.herName}!
            </span>
          </h1>
          <p
            className="fade-up mx-auto mt-1 max-w-xs font-display text-xl italic text-muted-foreground sm:max-w-md sm:text-2xl"
            style={{ animationDelay: "1.2s" }}
          >
            {c.subline}
          </p>

          <div className="fade-up mt-9 flex flex-col items-center" style={{ animationDelay: "1.5s" }}>
            <button
              type="button"
              onClick={tapCake}
              aria-label={candlesLit ? "Blow out the candles and make a wish" : "Light the candles again"}
              className="rounded-3xl outline-hidden transition-transform focus-visible:ring-3 focus-visible:ring-ring active:scale-95"
            >
              <Cake lit={candlesLit} />
            </button>
            <p className="mt-2 font-hand text-xl text-muted-foreground">
              {candlesLit ? c.cakeHint : "tap again to relight 🕯️"}
            </p>
          </div>

          {!letterOpen && (
            <div className="fade-up mt-8" style={{ animationDelay: "2.3s" }}>
              <SoftButton className="soft-pulse" onClick={() => setLetterOpen(true)}>
                {c.letterButton}
              </SoftButton>
            </div>
          )}
        </div>
      </section>

      {/* ---------- The letter ---------- */}
      {letterOpen && (
        <section ref={letterRef} className="relative scroll-mt-6 px-5 py-20 sm:py-28">
          <Butterfly tone="blush" className="right-[10%] top-10" />
          <Reveal>
            <Letter instant={returning} onDone={() => setLetterDone(true)} />
          </Reveal>
          {letterDone && !giftsOpen && (
            <div className="fade-up mt-10 text-center" style={{ animationDelay: "0.8s" }}>
              <SoftButton className="soft-pulse" onClick={() => setGiftsOpen(true)}>
                {content.letter.giftsButton}
              </SoftButton>
            </div>
          )}
        </section>
      )}

      {/* ---------- Little gifts ---------- */}
      {giftsOpen && (
        <section ref={giftsRef} className="relative scroll-mt-6 px-5 py-20 sm:py-28">
          <FloatingHearts className="top-24 h-0" />
          <Reveal className="mx-auto mb-10 max-w-md text-center">
            <Divider />
            <h2 className="mt-5 font-display text-4xl font-medium italic text-foreground sm:text-5xl">
              {content.gifts.heading}
            </h2>
            <p className="mt-3 text-balance font-display text-xl text-muted-foreground">{content.gifts.subline}</p>
          </Reveal>
          <Reveal delay={150}>
            <Gifts opened={opened} onOpen={openGift} />
          </Reveal>
          {!finaleUnlocked && (
            <p className="mt-8 text-center font-hand text-xl text-muted-foreground">
              {content.gifts.progress.replace("{opened}", String(opened.size))}
            </p>
          )}
        </section>
      )}

      {/* ---------- Final surprise ---------- */}
      {giftsOpen && finaleUnlocked && (
        <section
          ref={finaleRef}
          className="relative flex min-h-[80dvh] scroll-mt-6 flex-col items-center justify-center px-6 pb-28 pt-16 text-center"
        >
          <FloralCorner className="-bottom-10 -right-12 w-56 rotate-180 opacity-80 sm:w-80" />
          {!finale ? (
            <div className="fade-up relative z-10">
              <p className="font-script text-5xl text-primary">{content.finale.teaser}</p>
              <SoftButton
                className="soft-pulse mt-6"
                onClick={() => {
                  setFinale(true);
                  setConfetti((n) => n + 1);
                  setPetals((n) => n + 1);
                }}
              >
                {content.finale.button}
              </SoftButton>
            </div>
          ) : (
            <div className="fade-up relative z-10 mx-auto max-w-lg rounded-[2rem] border border-card bg-card/75 px-7 py-12 shadow-soft backdrop-blur-md sm:px-12">
              <div className="flex justify-center gap-2">
                <Sparkle className="h-3 w-3 opacity-70" />
                <Sparkle className="h-4 w-4" />
                <Sparkle className="h-3 w-3 opacity-70" />
              </div>
              <h2 className="mt-5 font-display text-4xl font-medium italic text-foreground sm:text-5xl">
                {content.finale.heading}
              </h2>
              <p className="mt-6 text-balance font-display text-2xl leading-relaxed text-foreground">
                {content.finale.message}
              </p>
              <p className="mt-8 font-display text-lg italic text-muted-foreground">
                {content.finale.signOff}
              </p>
              <p className="font-script text-6xl text-primary">{content.fromName}</p>

              <button
                type="button"
                aria-label="Tap the heart"
                onClick={() => {
                  const taps = content.finale.heartTaps;
                  say(taps[heartTaps % taps.length] ?? "💗");
                  setHeartTaps((n) => n + 1);
                }}
                className={cn(
                  "soft-pulse mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl text-primary outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
                )}
              >
                ♥
              </button>

              <div className="mt-8">
                <SoftButton variant="ghost" onClick={onReplay}>
                  {content.finale.replay}
                </SoftButton>
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
