import { describe, expect, it } from "vitest";
import { formatCount, formatDay, levelFor, withLevels } from "@/lib/contributions";

describe("levelFor", () => {
  it("keeps inactive days empty", () => {
    expect(levelFor(0)).toBe(0);
    expect(levelFor(-1)).toBe(0);
    expect(levelFor(Number.NaN)).toBe(0);
  });

  it("maps counts onto the fixed bands, edges included", () => {
    const cases: [number, number][] = [
      [1, 1], [3, 1],
      [4, 2], [9, 2],
      [10, 3], [19, 3],
      [20, 4], [29, 4],
      [30, 5], [250, 5],
    ];
    for (const [count, level] of cases) expect(levelFor(count), `count ${count}`).toBe(level);
  });
});

describe("withLevels", () => {
  it("re-derives levels from counts and keeps dates, counts and total", () => {
    const out = withLevels({ total: 37, weeks: [[["2026-01-20", 3, 4], ["2026-01-21", 0, 2], ["2026-01-22", 34, 1]]] });
    expect(out).toEqual({ total: 37, weeks: [[["2026-01-20", 3, 1], ["2026-01-21", 0, 0], ["2026-01-22", 34, 5]]] });
  });
});

describe("tooltip text", () => {
  it("formats the date the same in every time zone", () => {
    expect(formatDay("2026-01-20")).toBe("Tuesday, January 20, 2026");
    expect(formatDay("2026-03-01")).toBe("Sunday, March 1, 2026");
  });

  it("pluralises counts", () => {
    expect(formatCount(0)).toBe("No contributions");
    expect(formatCount(1)).toBe("1 contribution");
    expect(formatCount(1200)).toBe("1,200 contributions");
  });
});
