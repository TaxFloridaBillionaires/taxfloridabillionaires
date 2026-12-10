import { describe, expect, it } from "vitest";
import { spendingItems } from "@/data/gameData";
import { spendingBulkStep } from "./spendingSteps";

describe("spending bulk controls", () => {
  it("offers +100 for Summer Food Benefits", () => {
    const item = spendingItems.find(item => item.id === "summer_food")!;
    expect(spendingBulkStep(item.costPerUnit, 7000)).toBe(100);
  });

  it("offers the same +100 option for every item when 100 units fit the budget", () => {
    for (const item of spendingItems) {
      expect(spendingBulkStep(item.costPerUnit, item.costPerUnit * 100)).toBe(100);
    }
  });

  it("uses smaller steps when the budget cannot fund 100 units", () => {
    expect(spendingBulkStep(100, 9999)).toBe(10);
    expect(spendingBulkStep(100, 999)).toBe(1);
  });
});