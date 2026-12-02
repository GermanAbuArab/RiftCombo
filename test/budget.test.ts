import { describe, expect, it, vi } from "vitest";
import { budgetMs } from "./budget.js";

describe("budgetMs (#765)", () => {
  it("keeps the base budget on a machine with spare cores", () => {
    expect(budgetMs(60000, [0.5, 0.5, 0.5], 12)).toBe(60000);
    expect(budgetMs(60000, [0, 0, 0], 12)).toBe(60000); // os.loadavg() on Windows
    expect(budgetMs(60000, [12, 12, 12], 12)).toBe(60000);
  });

  it("scales by the load per core: load 57 on 12 cores is 4.75x", () => {
    expect(budgetMs(60000, [57, 50, 40], 12)).toBe(285000);
  });

  it("reads the larger of the 1- and 5-minute averages, so a run that starts in a lull still gets room", () => {
    expect(budgetMs(60000, [10, 30, 0], 12)).toBe(150000);
    expect(budgetMs(60000, [30, 10, 0], 12)).toBe(150000);
  });

  it("ignores the 15-minute average", () => {
    expect(budgetMs(60000, [0, 0, 120], 12)).toBe(60000);
  });

  it("caps the factor at 8, so a hang stays bounded", () => {
    expect(budgetMs(60000, [200, 200, 200], 12)).toBe(480000);
  });

  it("rounds to whole milliseconds", () => {
    expect(budgetMs(60000, [13, 0, 0], 7)).toBe(111429);
  });

  it("counts a non-finite or negative load, or fewer than 1 core, as factor 1", () => {
    expect(budgetMs(60000, [Number.NaN, 50, 0], 12)).toBe(60000);
    expect(budgetMs(60000, [50, Number.POSITIVE_INFINITY, 0], 12)).toBe(60000);
    expect(budgetMs(60000, [-1, 50, 0], 12)).toBe(60000);
    expect(budgetMs(60000, [], 12)).toBe(60000);
    expect(budgetMs(60000, [50, 50, 50], 0)).toBe(60000);
    expect(budgetMs(60000, [50, 50, 50], Number.NaN)).toBe(60000);
  });

  it("scales vitest's own 5 s test default the same way (#834)", () => {
    expect(budgetMs(5000, [0.5, 0.5, 0.5], 12)).toBe(5000);
    expect(budgetMs(5000, [0, 0, 0], 12)).toBe(5000);
    expect(budgetMs(5000, [12, 12, 12], 12)).toBe(5000);
    expect(budgetMs(5000, [57, 50, 40], 12)).toBe(23750);
    expect(budgetMs(5000, [200, 200, 200], 12)).toBe(40000);
  });

  it("samples this machine's load and core count into BUDGET_MS and TEST_BUDGET_MS", async () => {
    vi.doMock("node:os", () => ({ default: { loadavg: () => [57, 50, 40], cpus: () => new Array(12).fill({}) } }));
    vi.resetModules();
    try {
      const budget = await import("./budget.js");
      expect(budget.BUDGET_MS).toBe(285000);
      expect(budget.TEST_BUDGET_MS).toBe(23750);
    } finally {
      vi.doUnmock("node:os");
      vi.resetModules();
    }
  });

  it("is what vitest.config.ts gives every test and hook that names no budget (#834)", async () => {
    const { default: config } = await import("../vitest.config.js");
    const budget = await import("./budget.js");
    expect(config.test?.testTimeout).toBe(budget.TEST_BUDGET_MS);
    expect(config.test?.hookTimeout).toBe(budget.BUDGET_MS);
  });
});
