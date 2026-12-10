import { savedBudgetFor, shareUrl, shortShareUrl, type Purchases, type SavedBudget } from "./budgetShare";
import { publicSubmit } from "./publicSubmit";

const SAVE_TIMEOUT_MS = 4000;
const saves = new Map<string, Promise<string | null>>();

const saveCode = async (budget: SavedBudget): Promise<string | null> => {
  const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), SAVE_TIMEOUT_MS));
  const save = publicSubmit({ type: "save_budget", ...budget })
    .then((res) => (res.ok && res.code ? res.code : null))
    .catch(() => null);
  return Promise.race([save, timeout]);
};

/**
 * The short link for a budget. If saving fails or takes too long, falls back
 * to the long link, which needs no backend, so sharing always works.
 */
export const shortUrlFor = async (rate: number, purchases: Purchases): Promise<string> => {
  const budget = savedBudgetFor(rate, purchases);
  const key = `${budget.rate}|${budget.items}`;
  let pending = saves.get(key);
  if (!pending) {
    pending = saveCode(budget);
    saves.set(key, pending);
  }
  const code = await pending;
  if (!code) {
    saves.delete(key);
    return shareUrl(rate, purchases);
  }
  return shortShareUrl(code);
};

export const loadSavedBudget = async (code: string): Promise<SavedBudget | null> => {
  const res = await publicSubmit({ type: "load_budget", code }).catch(() => null);
  if (!res?.ok || typeof res.rate !== "number" || typeof res.items !== "string") return null;
  return { rate: res.rate, items: res.items };
};
