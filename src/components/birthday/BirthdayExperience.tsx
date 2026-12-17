import { useEffect, useState } from "react";

import { content } from "@/content/birthday";
import { describeArrival, type Arrival as ArrivalInfo } from "@/lib/lateness";

import { Arrival } from "./Arrival";
import { useWhisper } from "./bits";
import { MainStage } from "./MainStage";
import { MusicButton } from "./MusicButton";
import { Welcome } from "./Welcome";

/** Remembered in this browser only, so a second visit skips the first-time reveal. */
export const VISITED_KEY = "laiba-birthday-visited";

type Stage = "welcome" | "arrival" | "main";

function readVisited(): boolean {
  try {
    return window.localStorage.getItem(VISITED_KEY) === "yes";
  } catch {
    return false;
  }
}

function rememberVisit() {
  try {
    window.localStorage.setItem(VISITED_KEY, "yes");
  } catch {
    // Private browsing can refuse storage; the surprise still works.
  }
}

export function BirthdayExperience() {
  const [stage, setStage] = useState<Stage>("welcome");
  const [returning, setReturning] = useState<boolean | null>(null);
  const [arrival, setArrival] = useState<{ info: ArrivalInfo; at: Date } | null>(null);
  const [round, setRound] = useState(0);
  const { say, bubble } = useWhisper();

  useEffect(() => {
    setReturning(readVisited());
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage, round]);

  const openSurprise = () => {
    if (returning) {
      setStage("main");
      return;
    }
    const now = new Date();
    setArrival({ info: describeArrival(now, new Date(content.birthdayStart)), at: now });
    setStage("arrival");
  };

  const enterCelebration = () => {
    rememberVisit();
    setStage("main");
  };

  const replay = () => {
    setReturning(true);
    setRound((n) => n + 1);
    setStage("welcome");
  };

  return (
    <div className="relative min-h-dvh">
      <div className="page-wash pointer-events-none fixed inset-0 -z-10" aria-hidden />
      <MusicButton />

      {stage === "welcome" && <Welcome key={round} returning={returning} onOpen={openSurprise} />}
      {stage === "arrival" && arrival && (
        <Arrival arrival={arrival.info} openedAt={arrival.at} onContinue={enterCelebration} />
      )}
      {stage === "main" && (
        <MainStage key={round} returning={returning === true} say={say} onReplay={replay} />
      )}

      {bubble}
    </div>
  );
}
