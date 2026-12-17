import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useState, type ReactNode } from "react";

import bouquet from "@/assets/bouquet.webp.asset.json";
import { content } from "@/content/birthday";
import { cn } from "@/lib/utils";

import { SoftButton } from "./bits";
import { Divider } from "./decor";

export type GiftId = "letter" | "bouquet" | "surprise" | "reminder";
export const GIFT_IDS: readonly GiftId[] = ["letter", "bouquet", "surprise", "reminder"];

const g = content.gifts;

const WRAP: Record<GiftId, string> = {
  letter: "bg-accent",
  bouquet: "bg-secondary",
  surprise: "bg-accent",
  reminder: "bg-secondary",
};

function GiftBody({ id }: { id: GiftId }): ReactNode {
  if (id === "letter") {
    return (
      <div className="letter-lines rounded-2xl border border-border bg-background px-6 pb-6 pt-[2.05em] text-left font-hand text-[1.55rem] text-foreground">
        <p>{g.letter.body}</p>
        <p className="text-right text-primary">— {content.fromName}</p>
      </div>
    );
  }
  if (id === "bouquet") {
    return (
      <div>
        <div className="mx-auto w-52 rounded-[1.5rem] bg-background p-2 sm:w-60">
          <img
            src={bouquet.url}
            alt="A watercolor bouquet of peonies, tulips and lavender tied with a ribbon"
            width={800}
            height={1200}
            className="fade-up h-auto w-full mix-blend-multiply"
          />
        </div>
        <p className="mt-4 font-display text-xl leading-relaxed text-foreground">{g.bouquet.body}</p>
      </div>
    );
  }
  if (id === "surprise") {
    return (
      <div className="relative rounded-2xl border border-dashed border-rosegold bg-background px-6 py-8">
        <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-card" aria-hidden />
        <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-card" aria-hidden />
        <p className="font-sans text-[11px] uppercase tracking-[0.35em] text-lavender-deep">
          Admit one · {content.herName}
        </p>
        <p className="mt-3 font-display text-3xl font-medium italic leading-tight text-primary">
          {g.surprise.couponTitle}
        </p>
        <p className="mt-4 font-display text-lg leading-relaxed text-foreground">
          {g.surprise.couponBody}
        </p>
        <p className="mt-4 font-hand text-2xl text-muted-foreground">signed, {content.fromName}</p>
      </div>
    );
  }
  return (
    <ul className="space-y-3 text-left">
      {g.reminder.items.map((item, i) => (
        <li
          key={item}
          className="fade-up flex gap-3 rounded-2xl bg-background px-4 py-3 font-display text-lg leading-snug text-foreground"
          style={{ animationDelay: `${0.25 + i * 0.22}s` }}
        >
          <span className="mt-0.5 text-blush-deep" aria-hidden>
            ♥
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Gifts({
  opened,
  onOpen,
}: {
  opened: ReadonlySet<GiftId>;
  /** Called as each present is unwrapped. */
  onOpen: (id: GiftId) => void;
}) {
  const [wiggling, setWiggling] = useState<GiftId | null>(null);
  const [active, setActive] = useState<GiftId | null>(null);

  const unwrap = (id: GiftId) => {
    if (wiggling) return;
    setWiggling(id);
    window.setTimeout(() => {
      setWiggling(null);
      setActive(id);
      onOpen(id);
    }, 520);
  };

  return (
    <>
      <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-4 sm:gap-5">
        {GIFT_IDS.map((id) => {
          const isOpened = opened.has(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => unwrap(id)}
              className={cn(
                "group relative flex flex-col items-center overflow-hidden rounded-[1.75rem] border border-card bg-card/80 px-3 pb-5 pt-7 text-center shadow-soft outline-hidden backdrop-blur-md transition-transform duration-300 focus-visible:ring-3 focus-visible:ring-ring active:scale-95",
                wiggling === id && "gift-wiggle",
              )}
            >
              <span
                className={cn(
                  "relative flex h-16 w-16 items-center justify-center rounded-full text-3xl ring-1 ring-rosegold/40 ring-offset-4 ring-offset-card",
                  WRAP[id],
                )}
                aria-hidden
              >
                {g[id].emoji}
              </span>
              <span className="relative mt-4 font-display text-xl font-medium leading-tight text-foreground">
                {g[id].title}
              </span>
              <span
                className={cn(
                  "relative mt-2 font-sans text-[11px] uppercase tracking-[0.22em]",
                  isOpened ? "text-primary" : "text-muted-foreground",
                )}
              >
                {isOpened ? g.opened : g.tapToOpen}
              </span>
            </button>
          );
        })}
      </div>

      <DialogPrimitive.Root open={active !== null} onOpenChange={(o) => !o && setActive(null)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="overlay-in fixed inset-0 z-50 bg-foreground/25 backdrop-blur-sm" />
          {active && (
            <DialogPrimitive.Content
              aria-describedby={undefined}
              className="dialog-pop fixed left-1/2 top-1/2 z-50 max-h-[86dvh] w-[calc(100vw-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-[2rem] border border-card bg-card px-6 pb-7 pt-9 text-center shadow-soft outline-hidden sm:px-8"
            >
              <div className="text-4xl" aria-hidden>
                {g[active].emoji}
              </div>
              <DialogPrimitive.Title className="mt-2 font-display text-3xl font-medium italic text-foreground">
                {g[active].heading}
              </DialogPrimitive.Title>
              <div className="my-5">
                <Divider />
              </div>
              <GiftBody id={active} />
              <DialogPrimitive.Close asChild>
                <SoftButton variant="ghost" className="mt-6">
                  {g.close}
                </SoftButton>
              </DialogPrimitive.Close>
              <DialogPrimitive.Close
                aria-label={g.close}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </DialogPrimitive.Close>
            </DialogPrimitive.Content>
          )}
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}
