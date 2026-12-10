import { describe, expect, it } from "vitest";
import { billionaires, totalBillionaireWealth } from "./gameData";

describe("Florida billionaire list", () => {
  it("leaves out people who no longer live in Florida", () => {
    const names = billionaires.map((b) => b.name);
    for (const gone of ["Sergey Brin", "Peter Thiel", "Mark Zuckerberg", "Leonid Radvinsky", "William Berkley & family"]) {
      expect(names).not.toContain(gone);
    }
  });

  it("ranks Jeff Bezos first and totals the listed fortunes", () => {
    expect(billionaires[0].name).toBe("Jeff Bezos");
    const sum = billionaires.reduce((t, b) => t + b.netWorth, 0);
    expect(totalBillionaireWealth).toBe(Math.round(sum));
    for (let i = 1; i < billionaires.length; i++) {
      expect(billionaires[i - 1].netWorth).toBeGreaterThanOrEqual(billionaires[i].netWorth);
    }
  });
});
