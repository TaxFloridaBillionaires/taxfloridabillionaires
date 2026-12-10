import { LANGS, useLanguage, type Lang } from "@/i18n";
import { trackEvent } from "@/lib/publicSubmit";

/** English / Español / Kreyòl. "light" sits on the blue page, "onRed" inside the menu. */
export const LanguageSwitcher = ({ tone = "light", className = "" }: { tone?: "light" | "onRed"; className?: string }) => {
  const { lang, setLang, t } = useLanguage();

  const choose = (next: Lang) => {
    if (next === lang) return;
    trackEvent("language_changed", { from: lang, to: next });
    setLang(next);
  };

  const active = tone === "light" ? "bg-secondary text-secondary-foreground" : "bg-primary-foreground text-primary";
  const idle =
    tone === "light"
      ? "text-foreground hover:bg-muted"
      : "text-primary-foreground hover:bg-primary-foreground/15";
  const frame = tone === "light" ? "border-foreground/70 bg-background" : "border-primary-foreground/70";

  return (
    <div role="group" aria-label={t.nav.language} className={`inline-flex rounded-full border-2 p-0.5 ${frame} ${className}`}>
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => choose(code)}
          className={`rounded-full px-2.5 h-7 text-xs font-semibold transition-colors ${lang === code ? active : idle}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};
