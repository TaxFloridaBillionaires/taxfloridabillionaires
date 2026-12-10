import { describe, expect, it } from "vitest";
import { billionaires, spendingItems } from "@/data/gameData";
import { formatMoney, impactLines, shareText, shareUrl } from "@/lib/budgetShare";
import { budgetCopy, categoryCopy, industryCopy, itemCopy, whyCopy } from "./data";
import { formatBillions, formatTrillions, pickLang, withLang } from "./lang";

describe("choosing the language", () => {
  it("opens in the language named in the link first", () => {
    expect(pickLang("ht", "es", ["en-US"])).toBe("ht");
  });

  it("then uses the visitor's saved choice", () => {
    expect(pickLang(null, "es", ["ht"])).toBe("es");
  });

  it("then matches a Spanish or Creole device, and falls back to English", () => {
    expect(pickLang(null, null, ["es-US", "en"])).toBe("es");
    expect(pickLang(null, null, ["ht-HT"])).toBe("ht");
    expect(pickLang(null, null, ["en-US", "es"])).toBe("en");
    expect(pickLang(null, null, ["fr-FR"])).toBe("en");
    expect(pickLang("xx", "yy", [])).toBe("en");
  });
});

describe("shared links", () => {
  it("leave English links unchanged and carry Spanish or Creole", () => {
    const short = "https://taxfloridabillionaires.com/?s=abcdef";
    expect(withLang(short, "en")).toBe(short);
    expect(withLang(short, "es")).toBe(`${short}&lang=es`);
    expect(withLang(shareUrl(2, { school_meals: 1 }), "ht")).toBe(
      "https://taxfloridabillionaires.com/?rate=2&b=school_meals-1&lang=ht",
    );
  });
});

describe("money in Spanish and Creole", () => {
  it("never writes a billion as B, which reads as a million millions", () => {
    expect(formatMoney(28800, "en")).toBe("$28.8B");
    expect(formatMoney(28800, "es")).toBe("$28.8 mil M");
    expect(formatMoney(28800, "ht")).toBe("$28.8 milya");
    expect(formatBillions(376, "es", 0)).toBe("$376 mil M");
    expect(formatTrillions(1438, "es", true)).toBe("$1.44 billones");
    expect(formatTrillions(1438, "ht", true)).toBe("$1.44 mil milya");
    expect(formatTrillions(1438, "en")).toBe("$1.44T");
  });

  it("keeps millions and thousands readable", () => {
    expect(formatMoney(500, "es")).toBe("$500 M");
    expect(formatMoney(0.055, "es")).toBe("$55.0 mil");
    expect(formatMoney(0.5, "ht")).toBe("$500 mil");
  });
});

describe("translated spending items", () => {
  it("covers every item, category and budget type in both languages", () => {
    for (const lang of ["es", "ht"] as const) {
      for (const item of spendingItems) {
        const copy = itemCopy[lang][item.id];
        expect(copy, `${lang} ${item.id}`).toBeDefined();
        expect(Boolean(copy.context), `${lang} ${item.id} context`).toBe(Boolean(item.realWorldContext));
        // "100 families" must stay 100 in every language, or the totals would be wrong.
        expect(copy.unit.match(/^[\d,]+/)?.[0], `${lang} ${item.id} unit`).toBe(item.unit.match(/^[\d,]+/)?.[0]);
        expect(categoryCopy[lang][item.category]).toBeTruthy();
      }
      expect(Object.keys(budgetCopy[lang]).sort()).toEqual(["education", "healthcare", "housing", "infrastructure", "jobs", "mixed"]);
    }
  });

  it("adds up results with the right singular and plural", () => {
    const one = impactLines({ prek_classroom: 1 }, "es")[0];
    expect(`${one.total} ${one.label}`).toBe("1 aula");
    const many = impactLines({ child_care_subsidy: 2 }, "es")[0];
    expect(`${many.total} ${many.label}`).toBe("200 familias");
    expect(many.name).toBe("Subsidios de cuidado infantil");
    const creole = impactLines({ child_care_subsidy: 2 }, "ht")[0];
    expect(`${creole.total} ${creole.label}`).toBe("200 fanmi");
  });

  it("writes the share message in the chosen language", () => {
    expect(shareText(2, { school_meals: 1000 }, "es")).toBe(
      "Yo les cobraría a los multimillonarios de Florida un impuesto de 2% al año y pondría $900 M en escuelas y cuidado infantil. ¿Qué pagarías tú?",
    );
    expect(shareText(2, { school_meals: 1000 }, "ht")).toContain("$900 M nan lekòl ak gadri");
    expect(shareText(2, { school_meals: 1000 })).toContain("$900M into schools and child care");
  });
});

describe("translated billionaire list", () => {
  it("has Spanish and Creole for every industry and every reason shown", () => {
    for (const b of billionaires) {
      expect(industryCopy[b.industry], b.industry).toHaveLength(2);
      expect(whyCopy[b.whyMoved], b.whyMoved).toHaveLength(2);
    }
  });
});
