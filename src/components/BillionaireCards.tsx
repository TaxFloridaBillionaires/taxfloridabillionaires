import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { billionaires, type Billionaire } from "@/data/gameData";
import { useLanguage } from "@/i18n";
import { billionaireText } from "@/i18n/data";
import { formatBillions } from "@/i18n/lang";
import { PosterHeading } from "./PosterHeading";

interface BillionaireCardsProps {
  onContinue: () => void;
}

const useColumns = () => {
  const [cols, setCols] = useState(1);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCols(w >= 1024 ? 4 : w >= 768 ? 3 : w >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return cols;
};


const BillionaireCard = ({ b, index }: { b: Billionaire; index: number }) => {
  const { t, lang } = useLanguage();
  const isLocalBorn = b.movedFrom === "Born in FL (rare!)";
  const local = billionaireText(b, lang);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      tabIndex={0}
      className="bg-card border-2 border-border rounded-lg p-4 md:p-5 hover:border-foreground focus:border-foreground transition-colors group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-2 md:mb-3">
        <span className="text-4xl md:text-5xl">{b.emoji}</span>
        <span className="font-display bg-secondary text-secondary-foreground text-2xl rounded-full px-3 py-0.5 whitespace-nowrap">{formatBillions(b.netWorth, lang, Number.isInteger(b.netWorth) ? 0 : 1)}</span>
      </div>
      <h3 className="font-display text-3xl md:text-3xl text-foreground mb-1">{b.name}</h3>
      <p className="text-muted-foreground text-base md:text-base mb-2 md:mb-3">{local.source} · {local.industry}</p>
      <div className="text-base md:text-base space-y-1 md:space-y-1.5">
        <div className="flex items-center gap-1">
          <span className="text-muted-foreground">📍</span>
          <span className="text-foreground">{b.city}, FL</span>
        </div>
        {b.movedFrom === "Not reported" ? null : !isLocalBorn ? (
          <div className="flex items-center gap-1">
            <span>✈️</span>
            <span className="text-muted-foreground">{t.cards.from(local.movedFrom, local.movedYear)}</span>
          </div>
        ) : (
          <div className="flex items-center gap-1">
            <span>🌴</span>
            <span className="text-foreground font-semibold">{t.cards.fromFlorida}</span>
          </div>
        )}
      </div>
      <p className="text-muted-foreground text-base md:text-base mt-2 md:mt-3 italic opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity">
        "{local.whyMoved}"
      </p>
    </motion.div>
  );
};

export const BillionaireCards = ({ onContinue }: BillionaireCardsProps) => {
  const { t } = useLanguage();
  const cols = useColumns();
  const [rows, setRows] = useState(2);

  const capacity = cols * rows;
  const hasMore = billionaires.length > capacity;
  // Reserve the last cell for the "see more" tile when there are more to show
  const shown = hasMore ? billionaires.slice(0, capacity - 1) : billionaires;
  const hiddenCount = billionaires.length - shown.length;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <PosterHeading heading={t.cards.heading} className="text-foreground" secondFont="display" />
      </motion.div>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {shown.map((b, i) => (
          <div key={b.name}>
            <BillionaireCard b={b} index={i % cols} />
          </div>
        ))}

        {hasMore && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setRows(r => r + 2)}
            aria-label={t.cards.showMore(Math.min(hiddenCount, cols * 2))}
            className="min-h-[160px] rounded-lg border-2 border-foreground text-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors flex flex-col items-center justify-center gap-2 p-4"
          >
            <span className="font-mono text-4xl leading-none">＋</span>
            <span className="font-display text-2xl tracking-wider">{t.cards.seeMore}</span>
            <span className="text-sm opacity-80">{t.cards.more(hiddenCount)}</span>
          </motion.button>
        )}
      </div>

      <div className="text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onContinue}
          className="bg-primary text-primary-foreground font-display text-xl sm:text-2xl px-8 sm:px-10 py-4 rounded-full hover:brightness-110 transition-all"
        >
          {t.cards.cta}
        </motion.button>
      </div>

    </section>
  );
};
