export type Lang = "en" | "es" | "ht";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "ht", label: "Kreyòl" },
];

export const LANG_STORAGE_KEY = "tfb-lang";

const isLang = (value: unknown): value is Lang => value === "en" || value === "es" || value === "ht";

/** A language named in the link wins, then the visitor's saved choice, then their device language. */
export const pickLang = (param: string | null, stored: string | null, device: readonly string[]): Lang => {
  if (isLang(param)) return param;
  if (isLang(stored)) return stored;
  for (const tag of device) {
    const base = tag.toLowerCase().split("-")[0];
    if (base === "es" || base === "ht") return base;
    if (base === "en") return "en";
  }
  return "en";
};

/** Shared links open in the sender's language; English links stay as they were. */
export const withLang = (url: string, lang: Lang): string =>
  lang === "en" ? url : `${url}${url.includes("?") ? "&" : "?"}lang=${lang}`;

/** How dollar amounts are written. Spanish and Creole avoid "B", which reads as a million millions. */
export const MONEY: Record<Lang, { b: string; m: string; k: string; t: string; tLong: string }> = {
  en: { b: "B", m: "M", k: "K", t: "T", tLong: " trillion" },
  es: { b: " mil M", m: " M", k: " mil", t: " billones", tLong: " billones" },
  ht: { b: " milya", m: " M", k: " mil", t: " mil milya", tLong: " mil milya" },
};

/** "$28.8B" from a figure in billions. */
export const formatBillions = (billions: number, lang: Lang = "en", decimals = 1): string =>
  `$${billions.toFixed(decimals)}${MONEY[lang].b}`;

/** "$1.44T" or "$1.44 trillion" from a figure in billions. */
export const formatTrillions = (billions: number, lang: Lang = "en", long = false): string =>
  `$${(billions / 1000).toFixed(2)}${long ? MONEY[lang].tLong : MONEY[lang].t}`;
