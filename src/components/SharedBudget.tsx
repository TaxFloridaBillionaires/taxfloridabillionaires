import { useEffect } from "react";
import { budgetCopyFor, budgetType, formatMoney, totalSpent, type Purchases } from "@/lib/budgetShare";
import { useLanguage } from "@/i18n";
import { trackEvent } from "@/lib/publicSubmit";
import { PosterCard } from "./PosterCard";

interface SharedBudgetProps {
  rate: number;
  purchases: Purchases;
  onMakeOwn: () => void;
  onChangeThis: () => void;
}

/** Shown at the top of the page when someone opens a shared budget link. */
export const SharedBudget = ({ rate, purchases, onMakeOwn, onChangeThis }: SharedBudgetProps) => {
  const { t, lang } = useLanguage();
  useEffect(() => {
    trackEvent("shared_budget_opened", { tax_rate: rate, spent: totalSpent(purchases) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="px-6 pt-10 pb-16 border-b-2 border-border">
      <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-[minmax(0,320px),minmax(0,1fr)] items-center">
        <div className="w-full max-w-[320px] mx-auto rounded-lg overflow-hidden border-2 border-foreground">
          <PosterCard purchases={purchases} taxRate={rate} />
        </div>
        <div className="text-center md:text-left">
          <span className="inline-block bg-secondary text-secondary-foreground font-display text-lg rounded-full px-4 py-1 mb-4">
            {budgetCopyFor(lang)[budgetType(purchases)].label}
          </span>
          <h1 className="font-display text-5xl md:text-7xl mb-4">{t.shared.title}</h1>
          <p className="text-muted-foreground text-lg mb-8">
            {t.shared.before(rate)}
            <span className="text-foreground font-bold">{formatMoney(totalSpent(purchases), lang)}</span>
            {t.shared.after}
          </p>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <button
              type="button"
              onClick={onMakeOwn}
              className="rounded-full bg-primary text-primary-foreground font-display text-2xl px-8 h-14 hover:brightness-110 transition-all"
            >
              {t.shared.makeOwn}
            </button>
            <button
              type="button"
              onClick={onChangeThis}
              className="rounded-full bg-secondary text-secondary-foreground font-display text-2xl px-8 h-14 hover:opacity-90 transition-opacity"
            >
              {t.shared.change}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
