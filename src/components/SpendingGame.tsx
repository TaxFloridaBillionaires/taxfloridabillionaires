import { useState, useMemo, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { Share2 } from "lucide-react";
import { spendingItems, categoryLabels, totalBillionaireWealth, type SpendingItem } from "@/data/gameData";
import {
  budgetMillionsFor,
  budgetCopyFor,
  buildStarter,
  formatMoney,
  matchingStarter,
  starterBudgets,
  type BudgetType,
  type Purchases,
} from "@/lib/budgetShare";
import { trackEvent } from "@/lib/publicSubmit";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ImpactCard } from "./ImpactCard";
import { PosterCard } from "./PosterCard";
import { ShareActions } from "./ShareActions";
import { CommunityInput } from "./CommunityInput";
import { spendingBulkStep } from "@/lib/spendingSteps";
import { useLanguage } from "@/i18n";
import { categoryCopy, itemText } from "@/i18n/data";
import { PosterHeading } from "./PosterHeading";

interface SpendingGameProps {
  taxRate: number;
  initialPurchases?: Purchases;
}

export const SpendingGame = ({ taxRate, initialPurchases }: SpendingGameProps) => {
  const { t, lang } = useLanguage();
  const totalBudgetMillions = budgetMillionsFor(taxRate, totalBillionaireWealth);
  const [purchases, setPurchases] = useState<Purchases>(initialPurchases ?? {});
  const [shareOpen, setShareOpen] = useState(false);
  const pickedStarter = matchingStarter(purchases, totalBudgetMillions);
  const sharePosterRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [barVisible, setBarVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      // Show fixed bar while section top has scrolled past viewport top and bottom hasn't fully passed
      setBarVisible(rect.top <= 0 && rect.bottom > 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const spent = useMemo(() => {
    return Object.entries(purchases).reduce((sum, [id, qty]) => {
      const item = spendingItems.find(i => i.id === id);
      return sum + (item ? item.costPerUnit * qty : 0);
    }, 0);
  }, [purchases]);

  const remaining = totalBudgetMillions - spent;
  const percentSpent = (spent / totalBudgetMillions) * 100;

  const addItem = (item: SpendingItem, amount: number) => {
    const maxAffordable = Math.floor(remaining / item.costPerUnit);
    const toAdd = Math.min(amount, maxAffordable);
    if (toAdd <= 0) return;
    setPurchases(prev => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + toAdd,
    }));
  };

  const removeItem = (item: SpendingItem, amount: number) => {
    setPurchases(prev => {
      const current = prev[item.id] || 0;
      const newQty = Math.max(0, current - amount);
      if (newQty === 0) {
        const { [item.id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [item.id]: newQty };
    });
  };

  const categories = ["education", "healthcare", "jobs", "infrastructure", "housing"] as const;

  const applyStarter = (id: BudgetType) => {
    trackEvent("starter_budget_clicked", { starter: id, tax_rate: taxRate });
    setPurchases(buildStarter(id, totalBudgetMillions));
  };

  const openShare = () => {
    trackEvent("share_opened", { tax_rate: taxRate, spent });
    setShareOpen(true);
  };

  const stepButton =
    "h-11 md:h-9 rounded-full font-bold text-lg md:text-base disabled:opacity-30 transition-colors";

  const budgetBar = (
    <div className="bg-background border-b-2 border-border py-3 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center gap-3 mb-2">
          <span className="font-mono text-sm sm:text-base text-muted-foreground">
            {t.spend.spent} <span className="text-foreground font-bold whitespace-nowrap">{formatMoney(spent, lang)}</span>
          </span>
          {spent > 0 && (
            <button
              type="button"
              onClick={openShare}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground font-display text-base px-4 h-9 hover:opacity-90 transition-opacity"
            >
              <Share2 className="w-4 h-4" />
              {t.spend.shareMineShort}
            </button>
          )}
          <span className="font-mono text-sm sm:text-base text-muted-foreground text-right">
            {t.spend.left} <span className="text-foreground font-bold whitespace-nowrap">{formatMoney(remaining, lang)}</span>
          </span>
        </div>
        <div className="h-4 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            animate={{ width: `${Math.min(percentSpent, 100)}%` }}
            transition={{ type: "spring", stiffness: 100 }}
          />
        </div>
        <div className="text-center mt-1">
          <span className="font-mono text-sm text-muted-foreground">{t.spend.allocated(percentSpent.toFixed(1))}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} className="py-20 px-4 max-w-6xl mx-auto">
      {barVisible && !shareOpen && typeof document !== "undefined" && createPortal(
        <div className="fixed top-0 left-0 right-0 z-50 shadow-lg">{budgetBar}</div>,
        document.body
      )}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <div className="text-center mb-8">
          <PosterHeading heading={t.spend.heading} className="mb-6" />
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            {t.spend.introBefore}
            <span className="text-foreground font-bold">{formatMoney(totalBudgetMillions, lang)}</span>
            {t.spend.introAfter(taxRate)} {t.spend.introQuestion}
          </p>
        </div>

        {/* One-tap starting points */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {starterBudgets.map((starter) => (
            <button
              key={starter.id}
              type="button"
              onClick={() => applyStarter(starter.id)}
              aria-pressed={pickedStarter === starter.id}
              className={`rounded-full border-2 border-foreground px-4 h-10 font-display text-base hover:bg-secondary hover:text-secondary-foreground transition-colors ${
                pickedStarter === starter.id ? "bg-secondary text-secondary-foreground" : ""
              }`}
            >
              {budgetCopyFor(lang)[starter.id].label}
            </button>
          ))}
          {spent > 0 && (
            <button
              type="button"
              onClick={() => setPurchases({})}
              className="rounded-full px-4 h-10 font-display text-base text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
            >
              {t.spend.startOver}
            </button>
          )}
        </div>

        {/* Inline budget bar (in-flow copy) */}
        <div className="mb-8 -mx-4">{budgetBar}</div>

        {/* Shopping items by category */}
        {categories.map(cat => {
          const items = spendingItems.filter(i => i.category === cat);
          const catLabel = lang === "en" ? categoryLabels[cat].label : categoryCopy[lang][cat];
          return (
            <div key={cat} className="mb-10">
              <h3 className="font-display text-3xl md:text-4xl text-foreground mb-4 flex items-center gap-3">
                <span className="w-3 h-3 bg-primary" />
                {catLabel}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map(item => {
                  const qty = purchases[item.id] || 0;
                  const totalCost = item.costPerUnit * qty;
                  const canAfford = remaining >= item.costPerUnit;

                  const bigStep = spendingBulkStep(item.costPerUnit, totalBudgetMillions);
                  const local = itemText(item, lang);

                  return (
                    <div
                      key={item.id}
                      className={`bg-card border-2 rounded-lg p-4 md:p-5 transition-colors ${qty > 0 ? "border-foreground" : "border-border"}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-4xl md:text-4xl">{item.emoji}</span>
                            <h4 className="text-foreground text-3xl md:text-2xl">{local.name}</h4>
                          </div>
                          <p className="text-muted-foreground text-lg md:text-base mt-2">{local.description}</p>
                          <p className="font-mono text-lg md:text-base text-foreground font-bold mt-1">
                            {t.spend.per(formatMoney(item.costPerUnit, lang), local.unit)}
                          </p>
                          {local.context && (
                            <p className="text-muted-foreground text-lg md:text-base mt-1 italic">📌 {local.context}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => removeItem(item, 1)}
                            disabled={qty === 0}
                            aria-label={t.spend.decrease(local.name, 1)}
                            className={`${stepButton} w-11 md:w-9 border-2 border-foreground text-foreground hover:bg-muted`}
                          >−</button>
                          {bigStep > 1 && (
                            <button
                              onClick={() => removeItem(item, bigStep)}
                              disabled={qty < bigStep}
                              aria-label={t.spend.decrease(local.name, bigStep)}
                              className={`${stepButton} px-3 text-sm md:text-xs border-2 border-foreground text-foreground hover:bg-muted`}
                            >−{bigStep}</button>
                          )}
                          <span className="font-mono text-foreground font-bold min-w-[60px] text-center text-2xl md:text-xl">
                            {qty.toLocaleString()}
                          </span>
                          {bigStep > 1 && (
                            <button
                              onClick={() => addItem(item, bigStep)}
                              disabled={!canAfford}
                              aria-label={t.spend.increase(local.name, bigStep)}
                              className={`${stepButton} px-3 text-sm md:text-xs bg-secondary text-secondary-foreground hover:opacity-90`}
                            >+{bigStep}</button>
                          )}
                          <button
                            onClick={() => addItem(item, 1)}
                            disabled={!canAfford}
                            aria-label={t.spend.increase(local.name, 1)}
                            className={`${stepButton} w-11 md:w-9 bg-primary text-primary-foreground hover:opacity-90`}
                          >+</button>
                        </div>
                        {qty > 0 && (
                          <span className="font-mono text-xl md:text-lg text-foreground font-bold whitespace-nowrap">{formatMoney(totalCost, lang)}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Community Input */}
        <CommunityInput />

        {/* Impact Summary */}
        {spent > 0 && (
          <ImpactCard
            purchases={purchases}
            taxRate={taxRate}
            spent={spent}
            totalBudget={totalBudgetMillions}
          />
        )}
      </motion.div>

      <Dialog open={shareOpen} onOpenChange={setShareOpen}>
        <DialogContent className="max-w-sm max-h-[92vh] overflow-y-auto rounded-lg border-2 border-foreground">
          <DialogTitle className="font-display text-3xl">{t.spend.shareMine}</DialogTitle>
          <DialogDescription className="sr-only">{t.spend.shareHelp}</DialogDescription>
          <div className="w-full max-w-[270px] mx-auto rounded-lg overflow-hidden border-2 border-foreground">
            <PosterCard ref={sharePosterRef} purchases={purchases} taxRate={taxRate} />
          </div>
          <ShareActions posterRef={sharePosterRef} purchases={purchases} taxRate={taxRate} />
        </DialogContent>
      </Dialog>
    </section>
  );
};
