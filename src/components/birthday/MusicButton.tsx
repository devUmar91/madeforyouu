import { Music, Pause } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import melody from "@/assets/soft_birthday_melody.mp3.asset.json";
import { content } from "@/content/birthday";
import { cn } from "@/lib/utils";

/** Music never starts by itself: it only plays after she taps this button. */
export function MusicButton() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(
    () => () => {
      audio.current?.pause();
    },
    [],
  );

  const toggle = () => {
    if (!audio.current) {
      const el = new Audio(melody.url);
      el.loop = true;
      el.volume = 0.55;
      el.addEventListener("pause", () => setPlaying(false));
      el.addEventListener("playing", () => setPlaying(true));
      audio.current = el;
    }
    const el = audio.current;
    if (el.paused) {
      void el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  };

  const label = playing ? content.music.pause : content.music.play;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={playing}
      title={label}
      className={cn(
        "fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-card bg-card/80 text-primary shadow-soft outline-hidden backdrop-blur-md transition-transform focus-visible:ring-3 focus-visible:ring-ring active:scale-90",
        playing && "bg-accent",
      )}
    >
      {playing ? <Pause className="h-5 w-5" /> : <Music className="h-5 w-5" />}
    </button>
  );
}
