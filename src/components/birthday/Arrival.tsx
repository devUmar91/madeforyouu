import { content } from "@/content/birthday";
import { arrivalMessage, type Arrival as ArrivalInfo } from "@/lib/lateness";

import { SoftButton } from "./bits";
import { Divider, FloatingHearts, FloralCorner } from "./decor";

export function Arrival({
  arrival,
  openedAt,
  onContinue,
}: {
  arrival: ArrivalInfo;
  openedAt: Date;
  onContinue: () => void;
}) {
  // Always shown in Islamabad time, wherever the phone thinks it is.
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    hour: "numeric",
    minute: "2-digit",
    day: "numeric",
    month: "short",
  }).format(openedAt);

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-20">
      <FloralCorner className="-right-12 -top-10 w-60 -scale-x-100 opacity-80 sm:w-80" />
      <FloatingHearts className="bottom-24 h-0" />

      <div className="fade-up relative z-10 mx-auto w-full max-w-md rounded-[2rem] border border-card bg-card/75 px-7 py-10 text-center shadow-soft backdrop-blur-md sm:px-10">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-lavender-deep">
          Opened {clock} · Islamabad
        </p>
        <div className="mt-5">
          <Divider />
        </div>
        <p
          data-testid="arrival-message"
          className="mt-6 text-balance font-display text-[1.7rem] font-medium leading-snug text-foreground sm:text-3xl"
        >
          {arrivalMessage(content.arrival, arrival)}
        </p>
        <SoftButton onClick={onContinue} className="fade-up mt-8" style={{ animationDelay: "0.9s" }}>
          {content.arrival.button}
        </SoftButton>
      </div>
    </main>
  );
}
