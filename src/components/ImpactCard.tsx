import { useRef } from "react";
import { motion } from "framer-motion";
import { categoryLabels } from "@/data/gameData";
import { budgetType, budgetTypeCopy, formatMoney, impactLines, type Purchases } from "@/lib/budgetShare";
import { PosterCard } from "./PosterCard";
import { ShareActions } from "./ShareActions";

interface ImpactCardProps {
  purchases: Purchases;
  taxRate: number;
  spent: number;
  totalBudget: number;
}

const categories = ["education", "healthcare", "jobs", "infrastructure", "housing"] as const;

export const ImpactCard = ({ purchases, taxRate, spent, totalBudget }: ImpactCardProps) => {
  const posterRef = useRef<HTMLDivElement>(null);
  const lines = impactLines(purchases);
  const grouped = categories
    .map((cat) => ({ cat, label: categoryLabels[cat].label, items: lines.filter((l) => l.item.category === cat) }))
    .filter((g) => g.items.length > 0);
  const percentUsed = ((spent / totalBudget) * 100).toFixed(0);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-16" id="your-budget">
      <h3 className="font-display text-4xl md:text-6xl text-center mb-8">
        Your funded Florida vision
      </h3>

      <div className="grid gap-8 md:grid-cols-[minmax(0,340px),minmax(0,1fr)] items-start">
        <div className="w-full max-w-[340px] mx-auto rounded-lg overflow-hidden border-2 border-foreground">
          <PosterCard ref={posterRef} purchases={purchases} taxRate={taxRate} />
        </div>

        <div className="space-y-6">
          <div>
            <span className="inline-block bg-secondary text-secondary-foreground font-display text-xl rounded-full px-4 py-1.5 mb-4">
              {budgetTypeCopy[budgetType(purchases)].label}
            </span>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="font-mono text-2xl sm:text-3xl font-bold">{formatMoney(spent)}</p>
                <p className="text-muted-foreground text-sm mt-1">allocated</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="font-mono text-2xl sm:text-3xl font-bold">{percentUsed}%</p>
                <p className="text-muted-foreground text-sm mt-1">of budget used</p>
              </div>
            </div>
          </div>

          <ShareActions posterRef={posterRef} purchases={purchases} taxRate={taxRate} />

          {grouped.map(({ cat, label, items }) => (
            <div key={cat}>
              <p className="text-muted-foreground text-xs uppercase tracking-widest mb-2 font-semibold">{label}</p>
              <div className="grid grid-cols-2 gap-3">
                {items.map(({ item, total, label: unitLabel }) => (
                  <div key={item.id} className="flex flex-col items-center text-center bg-card border border-border rounded-lg px-3 py-3 gap-1">
                    <span className="text-2xl">{item.emoji}</span>
                    <p className="font-mono text-lg font-bold">{total.toLocaleString()}</p>
                    <p className="text-muted-foreground text-sm leading-tight">{unitLabel}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <p className="text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">
            Funded by a <span className="text-foreground font-bold">{taxRate}% annual wealth tax</span> on 100 Florida
            billionaires who moved to <em>avoid</em> taxes.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
