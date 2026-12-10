import { describe, it, expect } from "vitest";
import { spendingItems } from "@/data/gameData";
import {
  budgetMillionsFor,
  budgetType,
  buildStarter,
  decodeBudget,
  decodeSavedBudget,
  savedBudgetFor,
  shortCodeFrom,
  shortShareUrl,
  impactLines,
  matchingStarter,
  shareQuery,
  starterBudgets,
  totalSpent,
} from "./budgetShare";

const WEALTH = 1000; // $1,000B pool: a 2% tax raises $20B

describe("budget type", () => {
  it("is named after the category that gets more than half the money", () => {
    // $30M schools vs $10M housing
    expect(budgetType({ prek_classroom: 60, affordable_housing: 4 })).toBe("education");
    // $3B Medicaid vs $50M transit
    expect(budgetType({ medicaid_gap: 1, public_transit: 1 })).toBe("healthcare");
  });

  it("is mixed when no category gets more than half", () => {
    // $50M schools, $50M transit
    expect(budgetType({ prek_classroom: 100, public_transit: 1 })).toBe("mixed");
    expect(budgetType({})).toBe("mixed");
  });
});

describe("short share links", () => {
  it("reopen the exact same rate and spending choices", () => {
    const purchases = { clean_water: 300, shelter_retrofit: 100, affordable_housing: 5 };
    const saved = savedBudgetFor(1, purchases);
    expect(decodeSavedBudget(saved, 100000)).toEqual({ rate: 1, purchases });
  });

  it("save the same budget the same way whatever order it was built in", () => {
    expect(savedBudgetFor(2, { school_meals: 3, prek_classroom: 5 })).toEqual(
      savedBudgetFor(2, { prek_classroom: 5, school_meals: 3 }),
    );
  });

  it("are just the site address and a short code", () => {
    const url = shortShareUrl("K7m2pQ");
    expect(url).toBe("https://taxfloridabillionaires.com/?s=K7m2pQ");
    expect(shortCodeFrom(new URL(url).searchParams)).toBe("K7m2pQ");
  });

  it("ignore codes that are not letters and digits", () => {
    expect(shortCodeFrom(new URLSearchParams("s=abc"))).toBeNull();
    expect(shortCodeFrom(new URLSearchParams("s=K7m2p%3CQ"))).toBeNull();
    expect(shortCodeFrom(new URLSearchParams("rate=2"))).toBeNull();
  });
});

describe("share links", () => {
  it("reopens the same rate and the same purchases", () => {
    const purchases = { prek_classroom: 5, school_meals: 90, medicaid_gap: 2 };
    const query = shareQuery(3.5, purchases);
    expect(query).toBe("rate=3.5&b=prek_classroom-5.school_meals-90.medicaid_gap-2");
    expect(decodeBudget(new URLSearchParams(query), WEALTH)).toEqual({ rate: 3.5, purchases });
  });

  it("rejects rates the slider does not allow", () => {
    const b = "prek_classroom-1";
    expect(decodeBudget(new URLSearchParams(`rate=0.25&b=${b}`), WEALTH)).toBeNull();
    expect(decodeBudget(new URLSearchParams(`rate=15.5&b=${b}`), WEALTH)).toBeNull();
    expect(decodeBudget(new URLSearchParams(`rate=2.3&b=${b}`), WEALTH)).toBeNull();
    expect(decodeBudget(new URLSearchParams(`rate=abc&b=${b}`), WEALTH)).toBeNull();
  });

  it("rejects a budget that costs more than the tax raises", () => {
    // 0.5% of $1,000B is $5B; two Medicaid gaps cost $6B
    expect(decodeBudget(new URLSearchParams("rate=0.5&b=medicaid_gap-2"), WEALTH)).toBeNull();
    expect(decodeBudget(new URLSearchParams("rate=0.5&b=medicaid_gap-1"), WEALTH)).not.toBeNull();
  });

  it("ignores items it does not know and links with nothing left", () => {
    expect(decodeBudget(new URLSearchParams("rate=2&b=yacht-3.prek_classroom-4"), WEALTH)).toEqual({
      rate: 2,
      purchases: { prek_classroom: 4 },
    });
    expect(decodeBudget(new URLSearchParams("rate=2&b=yacht-3"), WEALTH)).toBeNull();
    expect(decodeBudget(new URLSearchParams("rate=2"), WEALTH)).toBeNull();
  });

  it("every spending option has an id that is safe in a link", () => {
    for (const item of spendingItems) expect(item.id).toMatch(/^[a-z0-9_]+$/);
  });
});

describe("starter budgets", () => {
  it("never spend more than the tax raises, at any rate on the slider", () => {
    for (let rate = 0.5; rate <= 15; rate += 0.5) {
      const budget = budgetMillionsFor(rate, 1664);
      for (const starter of starterBudgets) {
        const purchases = buildStarter(starter.id, budget);
        expect(totalSpent(purchases)).toBeLessThanOrEqual(budget + 1e-6);
        for (const qty of Object.values(purchases)) expect(Number.isInteger(qty)).toBe(true);
      }
    }
  });

  it("produce the kind of budget they are named for", () => {
    const budget = budgetMillionsFor(2, 1664);
    for (const starter of starterBudgets) {
      expect(budgetType(buildStarter(starter.id, budget))).toBe(starter.id);
    }
  });
});

describe("school staff grouping", () => {
  it("lists pre-K teachers and school counselors under Protecting Jobs", () => {
    for (const id of ["prek_teacher_salary", "school_counselor"]) {
      expect(spendingItems.find((item) => item.id === id)?.category).toBe("jobs");
    }
  });

  it("includes both in the Schools first and Jobs first starter budgets", () => {
    const budget = budgetMillionsFor(2, 1664);
    for (const starterId of ["education", "jobs"] as const) {
      const purchases = buildStarter(starterId, budget);
      expect(purchases.prek_teacher_salary).toBeGreaterThan(0);
      expect(purchases.school_counselor).toBeGreaterThan(0);
    }
  });
});

describe("teacher wording", () => {
  it("says which teachers each card funds", () => {
    const labels = Object.fromEntries(
      impactLines({ prek_teacher_salary: 2, save_teacher_jobs: 3 }).map((line) => [line.item.id, `${line.total} ${line.label}`]),
    );
    expect(labels.prek_teacher_salary).toBe("2 pre-K teachers");
    expect(labels.save_teacher_jobs).toBe("3 public school teachers");
  });
});

describe("impact lines", () => {
  it("multiplies units and pluralizes", () => {
    const lines = impactLines({ school_meals: 90, homelessness_program: 3, medicaid_gap: 2 });
    const byId = Object.fromEntries(lines.map((l) => [l.item.id, `${l.total} ${l.label}`]));
    expect(byId.school_meals).toBe("90000 students");
    expect(byId.homelessness_program).toBe("600 people");
    expect(byId.medicaid_gap).toBe("2 Medicaid gaps funded");
    expect(lines[0].item.id).toBe("medicaid_gap"); // biggest spend first
  });
});

describe("picked starter budget", () => {
  const budget = budgetMillionsFor(2, WEALTH);

  it("stays picked while the choices are exactly that starter", () => {
    for (const { id } of starterBudgets) {
      expect(matchingStarter(buildStarter(id, budget), budget)).toBe(id);
    }
  });

  it("is un-picked once an amount changes or everything is cleared", () => {
    const housing = buildStarter("housing", budget);
    expect(matchingStarter({ ...housing, affordable_housing: housing.affordable_housing - 1 }, budget)).toBeNull();
    expect(matchingStarter({ ...housing, public_transit: 1 }, budget)).toBeNull();
    expect(matchingStarter({}, budget)).toBeNull();
  });
});
