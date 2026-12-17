import { useState } from "react";

import { content } from "@/content/birthday";
import { cn } from "@/lib/utils";

import { SoftButton } from "./bits";
import { Butterfly, FloralCorner, Sparkle } from "./decor";

function Envelope({ open }: { open: boolean }) {
  return (
    <div className="relative mx-auto h-36 w-56 [perspective:900px] sm:h-40 sm:w-64" aria-hidden>
      {/* back */}
      <div className="absolute inset-0 rounded-xl bg-accent shadow-soft" />
      {/* the letter inside */}
      <div
        className={cn(
          "absolute inset-x-4 top-3 z-10 h-[85%] rounded-lg border border-border bg-card px-4 pt-4 transition-transform duration-700 ease-out",
          open && "-translate-y-[58%] delay-300",
        )}
      >
        <p className="text-center font-script text-3xl text-primary">for {content.herName}</p>
        <div className="mx-auto mt-2 h-px w-16 bg-rosegold/50" />
        <div className="mx-auto mt-2 h-px w-24 bg-lavender" />
      </div>
      {/* front pocket */}
      <div className="absolute inset-0 z-20 rounded-xl bg-card [clip-path:polygon(0_0,50%_58%,100%_0,100%_100%,0_100%)]" />
      <div className="absolute inset-0 z-20 rounded-xl border border-rosegold/40" />
      {/* top flap */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-[62%] origin-top rounded-t-xl bg-accent transition-transform duration-500 ease-in-out [clip-path:polygon(0_0,100%_0,50%_100%)]",
          open ? "z-[5] [transform:rotateX(180deg)]" : "z-30",
        )}
      />
      {/* seal */}
      <div
        className={cn(
          "absolute left-1/2 top-[52%] z-40 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-lg text-primary-foreground shadow-soft transition-all duration-300",
          open && "scale-50 opacity-0",
        )}
      >
        ♥
      </div>
    </div>
  );
}

export function Welcome({
  returning,
  onOpen,
}: {
  /** null until we know whether she has been here before. */
  returning: boolean | null;
  onOpen: () => void;
}) {
  const [opening, setOpening] = useState(false);

  const open = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 1250);
  };

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-20">
      <FloralCorner eager className="-left-10 -top-8 w-64 opacity-90 sm:w-80 lg:w-[26rem]" />
      <FloralCorner className="-bottom-8 -right-10 w-56 rotate-180 opacity-80 sm:w-72 lg:w-96" />
      <Butterfly className="right-[14%] top-[20%]" />
      <Butterfly tone="blush" className="bottom-[22%] left-[12%] [animation-delay:-5s]" />

      <div
        className={cn(
          "relative z-10 mx-auto max-w-md text-center transition-all duration-700",
          opening && "delay-700 -translate-y-3 opacity-0",
        )}
      >
        <p className="fade-up font-sans text-xs uppercase tracking-[0.35em] text-lavender-deep">
          {content.welcome.eyebrow}
        </p>

        <div className="fade-up mt-10" style={{ animationDelay: "0.2s" }}>
          <Envelope open={opening} />
        </div>

        <div
          className={cn(
            "mt-10 min-h-[11.5rem] transition-opacity duration-700",
            returning === null ? "opacity-0" : "opacity-100",
          )}
        >
          <h1 className="text-balance font-display text-[2rem] font-medium italic leading-tight text-foreground sm:text-4xl">
            {returning ? content.welcome.returningLine : content.welcome.line}
          </h1>
          <div className="mt-4 flex justify-center gap-2">
            <Sparkle className="h-2.5 w-2.5 opacity-70" />
            <Sparkle className="h-3.5 w-3.5" />
            <Sparkle className="h-2.5 w-2.5 opacity-70" />
          </div>
          <SoftButton
            onClick={open}
            disabled={returning === null}
            className={cn("mt-7", !opening && "soft-pulse")}
          >
            {returning ? content.welcome.returningButton : content.welcome.button}
          </SoftButton>
        </div>
      </div>
    </main>
  );
}
