import { useRef } from "react";
import { motion } from "framer-motion";
import { categoryLabels } from "@/data/gameData";
import { budgetCopyFor, budgetType, formatMoney, impactLines, type Purchases } from "@/lib/budgetShare";
import { useLanguage } from "@/i18n";
import { categoryCopy } from "@/i18n/data";
import { PosterCard } from "./PosterCard";
import { ShareActions } from "./ShareActions";

interface ImpactCardProps {
  purchases: Purchases;
  taxRate: number;
  spent: number;
  totalBudget: number;
}

export const ImpactCard = ({ purchases, taxRate, spent, totalBudget }: ImpactCardProps) => {
  const posterRef = useRef<HTMLDivElement>(null);
  const { t, lang } = useLanguage();
  const lines = impactLines(purchases, lang);
  const percentUsed = ((spent / totalBudget) * 100).toFixed(0);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-16" id="your-budget">
      <h3 className="font-display text-4xl md:text-6xl text-center mb-8">
        {t.impact.title}
      </h3>

      <div className="grid gap-8 md:grid-cols-[minmax(0,340px),minmax(0,1fr)] items-start">
        <div className="w-full max-w-[340px] mx-auto rounded-lg overflow-hidden border-2 border-foreground">
          <PosterCard ref={posterRef} purchases={purchases} taxRate={taxRate} />
        </div>

        <div className="space-y-6">
          <div>
            <span className="inline-block bg-secondary text-secondary-foreground font-display text-xl rounded-full px-4 py-1.5 mb-4">
              {budgetCopyFor(lang)[budgetType(purchases)].label}
            </span>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="font-mono text-2xl sm:text-3xl font-bold">{formatMoney(spent, lang)}</p>
                <p className="text-muted-foreground text-sm mt-1">{t.impact.allocated}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="font-mono text-2xl sm:text-3xl font-bold">{percentUsed}%</p>
                <p className="text-muted-foreground text-sm mt-1">{t.impact.ofBudget}</p>
              </div>
            </div>
          </div>

          <ShareActions posterRef={posterRef} purchases={purchases} taxRate={taxRate} />

          <div className="grid grid-cols-2 gap-3" data-testid="funded-items">
            {lines.map(({ item, total, label: unitLabel }) => (
              <div key={item.id} className="min-w-0 flex flex-col items-center text-center bg-card border border-border rounded-lg px-3 py-3 gap-1">
                <p className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">{lang === "en" ? categoryLabels[item.category].label : categoryCopy[lang][item.category]}</p>
                <span className="text-2xl">{item.emoji}</span>
                <p className="font-mono text-lg font-bold break-words w-full">{total.toLocaleString()}</p>
                <p className="text-muted-foreground text-sm leading-tight">{unitLabel}</p>
              </div>
            ))}
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">
            {t.impact.fundedBefore}
            <span className="text-foreground font-bold">{t.impact.fundedTax(taxRate)}</span>
            {t.impact.fundedMiddle}
            <em>{t.impact.fundedAvoid}</em>
            {t.impact.fundedAfter}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
