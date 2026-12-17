import { describe, expect, it } from "vitest";

import { content } from "@/content/birthday";
import { arrivalMessage, describeArrival } from "@/lib/lateness";

const start = new Date(content.birthdayStart);
const after = (ms: number) => new Date(start.getTime() + ms);
const MIN = 60_000;

describe("how late she opened it", () => {
  it("counts from midnight in Islamabad on 18 December 2026", () => {
    expect(start.toISOString()).toBe("2026-12-17T19:00:00.000Z");
  });

  it("says the real number of minutes, never a fixed one", () => {
    expect(describeArrival(after(5 * MIN), start).delayText).toBe("5 minutes");
    expect(describeArrival(after(1 * MIN + 30_000), start).delayText).toBe("1 minute");
    expect(arrivalMessage(content.arrival, describeArrival(after(12 * MIN), start))).toContain(
      "Madammm, 12 minutes late??",
    );
  });

  it("gives the special on-time message at midnight", () => {
    expect(describeArrival(start, start).kind).toBe("onTime");
    expect(describeArrival(after(59_000), start).kind).toBe("onTime");
    expect(arrivalMessage(content.arrival, describeArrival(start, start))).toBe(
      content.arrival.onTime,
    );
  });

  it("switches to hours and days when she is much later", () => {
    expect(describeArrival(after(130 * MIN), start).delayText).toBe("2 hours and 10 minutes");
    expect(describeArrival(after(180 * MIN), start).delayText).toBe("3 hours");
    const days = describeArrival(after((3 * 1440 + 60) * MIN), start);
    expect(days.kind).toBe("veryLate");
    expect(days.delayText).toBe("3 days and 1 hour");
  });

  it("notices when she peeks before midnight", () => {
    const early = describeArrival(after(-90 * MIN), start);
    expect(early.kind).toBe("early");
    expect(early.delayText).toBe("1 hour and 30 minutes");
  });
});
