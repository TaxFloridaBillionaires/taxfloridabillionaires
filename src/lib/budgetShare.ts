import { spendingItems, type SpendingItem } from "@/data/gameData";
import { budgetCopy, itemCopy } from "@/i18n/data";
import { en } from "@/i18n/en";
import { es } from "@/i18n/es";
import { ht } from "@/i18n/ht";
import { MONEY, type Lang } from "@/i18n/lang";

export type Purchases = Record<string, number>;
export type Category = SpendingItem["category"];
export type BudgetType = Category | "mixed";

export const MIN_RATE = 0.5;
export const MAX_RATE = 15;
export const SHARE_ORIGIN = "https://taxfloridabillionaires.com";

const itemById = new Map(spendingItems.map((i) => [i.id, i]));

/** Yearly revenue in millions for a tax rate (percent) on a wealth pool (billions). */
export const budgetMillionsFor = (rate: number, wealthBillions: number) =>
  ((wealthBillions * rate) / 100) * 1000;

export const totalSpent = (purchases: Purchases): number =>
  Object.entries(purchases).reduce((sum, [id, qty]) => {
    const item = itemById.get(id);
    return sum + (item ? item.costPerUnit * qty : 0);
  }, 0);

export const formatMoney = (millions: number, lang: Lang = "en"): string => {
  const { b, m, k } = MONEY[lang];
  if (millions >= 1000) return `$${(millions / 1000).toFixed(1)}${b}`;
  if (millions >= 100) return `$${millions.toFixed(0)}${m}`;
  if (millions >= 1) return `$${millions.toFixed(1)}${m}`;
  if (millions >= 0.1) return `$${(millions * 1000).toFixed(0)}${k}`;
  return `$${(millions * 1000).toFixed(1)}${k}`;
};

/**
 * A budget is named after one category when that category gets more than half
 * of the money spent. Anything else is a mixed budget.
 */
export const budgetType = (purchases: Purchases): BudgetType => {
  const byCategory: Partial<Record<Category, number>> = {};
  let spent = 0;
  for (const [id, qty] of Object.entries(purchases)) {
    const item = itemById.get(id);
    if (!item) continue;
    const cost = item.costPerUnit * qty;
    byCategory[item.category] = (byCategory[item.category] || 0) + cost;
    spent += cost;
  }
  if (spent <= 0) return "mixed";
  for (const [cat, cost] of Object.entries(byCategory)) {
    if (cost / spent > 0.5) return cat as Category;
  }
  return "mixed";
};

export const budgetTypeCopy: Record<
  BudgetType,
  { label: string; posterLines: [string, string]; goesTo: string }
> = {
  education: { label: "Schools first", posterLines: ["FUND OUR", "SCHOOLS"], goesTo: "schools and child care" },
  healthcare: { label: "Health care first", posterLines: ["FUND OUR", "HEALTH CARE"], goesTo: "health care" },
  jobs: { label: "Jobs first", posterLines: ["SAVE OUR", "JOBS"], goesTo: "keeping teachers, nurses and first responders on the job" },
  infrastructure: { label: "Rebuild first", posterLines: ["REBUILD", "FLORIDA"], goesTo: "transit, clean water and storm protection" },
  housing: { label: "Housing first", posterLines: ["HOUSE OUR", "NEIGHBORS"], goesTo: "housing" },
  mixed: { label: "A bit of everything", posterLines: ["FUND", "ALL OF IT"], goesTo: "schools, health care, housing and more" },
};

/** Budget names, poster lines and share wording in the visitor's language. */
export const budgetCopyFor = (lang: Lang) => (lang === "en" ? budgetTypeCopy : budgetCopy[lang]);

/** "prek_classroom-5.school_meals-10": only letters, digits, "_", "-" and "." so links stay clean. */
export const encodePurchases = (purchases: Purchases): string =>
  Object.entries(purchases)
    .filter(([id, qty]) => itemById.has(id) && Number.isInteger(qty) && qty > 0)
    .map(([id, qty]) => `${id}-${qty}`)
    .join(".");

export const shareQuery = (rate: number, purchases: Purchases): string =>
  `rate=${rate}&b=${encodePurchases(purchases)}`;

export const shareUrl = (rate: number, purchases: Purchases): string =>
  `${SHARE_ORIGIN}/?${shareQuery(rate, purchases)}`;

/** Short links carry only a code ("?s=K7m2pQ"); the budget itself is saved in the backend. */
const SHORT_CODE = /^[A-Za-z0-9]{6,10}$/;

export const shortShareUrl = (code: string): string => `${SHARE_ORIGIN}/?s=${code}`;

export const shortCodeFrom = (params: URLSearchParams): string | null => {
  const code = params.get("s");
  return code && SHORT_CODE.test(code) ? code : null;
};

export interface SavedBudget {
  rate: number;
  items: string;
}

/** What gets saved for a short link. Items are sorted so the same budget is always saved the same way. */
export const savedBudgetFor = (rate: number, purchases: Purchases): SavedBudget => ({
  rate,
  items: encodePurchases(Object.fromEntries(Object.entries(purchases).sort(([a], [b]) => a.localeCompare(b)))),
});

/** A saved budget goes through the same checks as a long link before it is shown. */
export const decodeSavedBudget = (saved: SavedBudget, wealthBillions: number) =>
  decodeBudget(new URLSearchParams({ rate: String(saved.rate), b: saved.items }), wealthBillions);

const shareWording = { en, es, ht };

export const shareText = (rate: number, purchases: Purchases, lang: Lang = "en"): string =>
  shareWording[lang].share.text(
    rate,
    formatMoney(totalSpent(purchases), lang),
    budgetCopyFor(lang)[budgetType(purchases)].goesTo,
  );

/**
 * Reads a shared budget from a link. Returns null unless the rate is one the
 * slider allows and the budget fits inside what that rate raises.
 */
export const decodeBudget = (
  params: URLSearchParams,
  wealthBillions: number,
): { rate: number; purchases: Purchases } | null => {
  const rawRate = params.get("rate");
  const rawItems = params.get("b");
  if (!rawRate || !rawItems) return null;

  const rate = Number(rawRate);
  if (!Number.isFinite(rate) || rate < MIN_RATE || rate > MAX_RATE || (rate * 2) % 1 !== 0) return null;

  const purchases: Purchases = {};
  for (const part of rawItems.split(".")) {
    const match = part.match(/^([a-z0-9_]+)-(\d{1,9})$/);
    if (!match) continue;
    const [, id, rawQty] = match;
    const qty = Number(rawQty);
    if (!itemById.has(id) || qty <= 0) continue;
    purchases[id] = (purchases[id] || 0) + qty;
  }
  if (Object.keys(purchases).length === 0) return null;
  if (totalSpent(purchases) > budgetMillionsFor(rate, wealthBillions) + 1e-6) return null;
  return { rate, purchases };
};

/** One-tap starting points: each splits the budget across a few items by share. */
export const starterBudgets: { id: BudgetType; split: [string, number][] }[] = [
  { id: "education", split: [["prek_classroom", 0.3], ["prek_teacher_salary", 0.1], ["child_care_subsidy", 0.2], ["school_meals", 0.15], ["afterschool_site", 0.15], ["school_counselor", 0.1]] },
  { id: "healthcare", split: [["medicaid_gap", 0.4], ["medicaid_enrollee", 0.3], ["community_health_center", 0.15], ["mobile_crisis_team", 0.1], ["school_nurse", 0.05]] },
  { id: "jobs", split: [["prek_teacher_salary", 0.15], ["school_counselor", 0.1], ["save_teacher_jobs", 0.3], ["save_healthcare_jobs", 0.25], ["first_responder_retention", 0.15], ["park_rangers", 0.05]] },
  { id: "infrastructure", split: [["flood_resilience", 0.3], ["power_grid", 0.2], ["clean_water", 0.2], ["public_transit", 0.2], ["shelter_retrofit", 0.1]] },
  { id: "housing", split: [["affordable_housing", 0.6], ["home_hardening", 0.25], ["homelessness_program", 0.15]] },
  { id: "mixed", split: [["prek_classroom", 0.2], ["medicaid_enrollee", 0.2], ["save_teacher_jobs", 0.2], ["flood_resilience", 0.2], ["affordable_housing", 0.2]] },
];

/** Whole units only, rounded down, so a starter budget never overspends. */
export const buildStarter = (id: BudgetType, budgetMillions: number): Purchases => {
  const starter = starterBudgets.find((s) => s.id === id);
  const purchases: Purchases = {};
  if (!starter) return purchases;
  for (const [itemId, share] of starter.split) {
    const item = itemById.get(itemId);
    if (!item) continue;
    const qty = Math.floor((budgetMillions * share) / item.costPerUnit + 1e-9);
    if (qty > 0) purchases[itemId] = qty;
  }
  return purchases;
};

/** The starter budget the current choices still match exactly, if any. Changing any amount un-picks it. */
export const matchingStarter = (purchases: Purchases, budgetMillions: number): BudgetType | null => {
  const chosen = Object.entries(purchases).filter(([, qty]) => qty > 0);
  if (chosen.length === 0) return null;
  for (const { id } of starterBudgets) {
    const built = buildStarter(id, budgetMillions);
    if (Object.keys(built).length === chosen.length && chosen.every(([itemId, qty]) => built[itemId] === qty)) return id;
  }
  return null;
};

// "1,000 students" -> { multiplier: 1000, label: "students" }; "person" -> { multiplier: 1, label: "person" }
const parseUnit = (unit: string): { multiplier: number; label: string } => {
  const match = unit.replace(/,/g, "").match(/^(\d+)\s+(.+)$/);
  if (match) return { multiplier: parseInt(match[1], 10), label: match[2] };
  return { multiplier: 1, label: unit };
};

const pluralize = (label: string, total: number): string => {
  if (total === 1) return label;
  if (label === "person" || label === "people") return "people";
  if (label === "facility") return "facilities";
  if (label === "municipality") return "municipalities";
  if (label === "county") return "counties";
  if (label === "job saved") return "jobs saved";
  if (label === "bus") return "buses";
  if (label === "Medicaid gap funded") return "Medicaid gaps funded";
  if (label === "tax revenue gap filled") return "tax revenue gaps filled";
  if (label.endsWith("s") || label.endsWith("d")) return label;
  return label + "s";
};

export interface ImpactLine {
  item: SpendingItem;
  qty: number;
  cost: number;
  total: number;
  label: string;
  /** The item's name in the visitor's language. */
  name: string;
}

/** What each purchase adds up to ("2 x 100 families" -> 200 families), biggest spend first. */
export const impactLines = (purchases: Purchases, lang: Lang = "en"): ImpactLine[] =>
  Object.entries(purchases)
    .flatMap(([id, qty]) => {
      const item = itemById.get(id);
      if (!item || qty <= 0) return [];
      const { multiplier, label } = parseUnit(item.unit);
      const total = qty * multiplier;
      const copy = lang === "en" ? undefined : itemCopy[lang][id];
      if (copy) return [{ item, qty, cost: item.costPerUnit * qty, total, label: total === 1 ? copy.one : copy.many, name: copy.name }];
      return [{ item, qty, cost: item.costPerUnit * qty, total, label: pluralize(label, total), name: item.name }];
    })
    .sort((a, b) => b.cost - a.cost);
