import { describe, expect, test } from "vitest";
import { computeROI, sortTasks, withDerived } from "../logic";

// Minimal Task shape used for withDerived
function makeTask(overrides: Partial<any> = {}) {
  const base = {
    id: overrides.id ?? Math.random().toString(16).slice(2),
    title: overrides.title ?? "Task",
    revenue: overrides.revenue ?? 100,
    timeTaken: overrides.timeTaken ?? 2,
    priority: overrides.priority ?? "Medium",
    status: overrides.status ?? "Todo",
    notes: overrides.notes ?? "",
    createdAt: overrides.createdAt ?? new Date().toISOString(),
    completedAt: overrides.completedAt,
  };
  return { ...base, ...overrides };
}

describe("computeROI", () => {
  test("calculates ROI and rounds to two decimals", () => {
    expect(computeROI(100, 2)).toBe(50);
    expect(computeROI(101, 2)).toBe(50.5);
  });
  test("returns null for timeTaken 0", () => {
    expect(computeROI(100, 0)).toBeNull();
  });
  test("returns null for non-finite inputs", () => {
    expect(computeROI(Number.POSITIVE_INFINITY, 1)).toBeNull();
    expect(computeROI(100, Number.NaN)).toBeNull();
  });
});

describe("sortTasks (stable tie-breaker)", () => {
  test("orders by ROI desc, priority desc, then title alphabetical", () => {
    const t1 = makeTask({
      title: "Alpha",
      revenue: 100,
      timeTaken: 2,
      priority: "Medium",
    });
    const t2 = makeTask({
      title: "Beta",
      revenue: 100,
      timeTaken: 2,
      priority: "Medium",
    });
    const derived = [withDerived(t2), withDerived(t1)];
    const sorted = sortTasks(derived);
    // Titles Alpha < Beta, so Alpha should come before Beta when ROI and priority tie
    expect(sorted.map((d) => d.title)).toEqual(["Alpha", "Beta"]);
  });
});
