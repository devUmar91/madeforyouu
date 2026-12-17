export type ArrivalKind = "early" | "onTime" | "late" | "veryLate";

export type Arrival = {
  kind: ArrivalKind;
  /** Whole minutes after midnight (negative when early). */
  minutes: number;
  /** Human wording such as "5 minutes" or "2 hours and 10 minutes". Empty when on time. */
  delayText: string;
};

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function describeDuration(totalMinutes: number): string {
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    return hours > 0 ? `${plural(days, "day")} and ${plural(hours, "hour")}` : plural(days, "day");
  }
  if (hours > 0) {
    return minutes > 0
      ? `${plural(hours, "hour")} and ${plural(minutes, "minute")}`
      : plural(hours, "hour");
  }
  return plural(minutes, "minute");
}

/** How late (or early) `now` is compared with the moment the birthday begins. */
export function describeArrival(now: Date, birthdayStart: Date): Arrival {
  const diffMs = now.getTime() - birthdayStart.getTime();

  if (diffMs < 0) {
    const minutes = Math.max(1, Math.ceil(-diffMs / 60000));
    return { kind: "early", minutes: -minutes, delayText: describeDuration(minutes) };
  }

  const minutes = Math.floor(diffMs / 60000);
  if (minutes === 0) return { kind: "onTime", minutes: 0, delayText: "" };

  return {
    kind: minutes >= 1440 ? "veryLate" : "late",
    minutes,
    delayText: describeDuration(minutes),
  };
}

export function arrivalMessage(templates: Record<ArrivalKind, string>, arrival: Arrival): string {
  return templates[arrival.kind].replaceAll("{delay}", arrival.delayText);
}
