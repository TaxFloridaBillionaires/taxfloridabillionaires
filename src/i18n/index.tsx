import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { en, type Dict } from "./en";
import { es } from "./es";
import { ht } from "./ht";
import { LANG_STORAGE_KEY, pickLang, type Lang } from "./lang";

export { LANGS, type Lang } from "./lang";

export const dictionaries: Record<Lang, Dict> = { en, es, ht };

interface LanguageValue {
  lang: Lang;
  t: Dict;
  setLang: (lang: Lang) => void;
}

// Without a provider (as in component tests) everything reads in English.
const LanguageContext = createContext<LanguageValue>({ lang: "en", t: en, setLang: () => {} });

const readStored = () => {
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    return null;
  }
};

const initialLang = (): Lang => {
  if (typeof window === "undefined") return "en";
  const param = new URLSearchParams(window.location.search).get("lang");
  const device = navigator.languages?.length ? navigator.languages : [navigator.language ?? "en"];
  return pickLang(param, readStored(), device);
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* private browsing: the choice lasts for this visit */
    }
    // A language named in the link would win again on reload, so drop it once the visitor chooses.
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      window.history.replaceState(window.history.state, "", url);
    }
  }, []);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
