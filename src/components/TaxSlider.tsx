import { useState } from "react";
import { motion } from "framer-motion";
import { totalBillionaireWealth } from "@/data/gameData";
import { AnimatedCounter } from "./AnimatedCounter";
import { trackEvent } from "@/lib/publicSubmit";

interface TaxSliderProps {
  onSetRate: (rate: number) => void;
}

const presets = [
  { rate: 1, label: "Modest 1%" },
  { rate: 2, label: "Warren Buffett's suggestion: 2%" },
  { rate: 5, label: "Bold 5%" },
  { rate: 10, label: "Ambitious 10%" },
];

export const TaxSlider = ({ onSetRate }: TaxSliderProps) => {
  const [rate, setRate] = useState(2);
  const revenue = (totalBillionaireWealth * rate) / 100; // in billions
  const revenueMillions = revenue * 1000; // in millions

  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="font-poster text-[clamp(3rem,13vw,7rem)] text-foreground mb-6">
          <span className="block">
            SET <span className="font-script text-[0.5em] ml-1">the</span>
          </span>
          <span className="block">TAX RATE</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          If Florida imposed a modest annual wealth tax on its billionaires, how much potential revenue would it generate?
        </p>

        {/* Rate display */}
        <div className="font-poster text-7xl sm:text-8xl md:text-9xl text-foreground mb-3">
          {rate}%
        </div>
        <p className="text-muted-foreground text-lg mb-6">annual wealth tax</p>

        {/* Slider */}
        <div className="mb-8">
          <div className="flex justify-between text-muted-foreground text-sm mb-2">
            <span>0.5%</span>
            <span>15%</span>
          </div>
          <input
            type="range"
            aria-label="Annual wealth tax rate"
            min={0.5}
            max={15}
            step={0.5}
            value={rate}
            onChange={e => setRate(Number(e.target.value))}
            className="rate-slider w-full"
            style={{
              background: `linear-gradient(to right, hsl(var(--foreground)) ${((rate - 0.5) / 14.5) * 100}%, hsl(var(--muted)) ${((rate - 0.5) / 14.5) * 100}%)`
            }}
          />
        </div>

        {/* Revenue */}
        <div className="bg-primary text-primary-foreground rounded-lg p-8 mb-8">
          <p className="font-display text-lg sm:text-xl mb-2">Potential Annual Revenue Generated</p>
          <div className="font-poster text-6xl md:text-7xl">
            ${revenue.toFixed(1)}B
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {presets.map(p => (
            <button
              key={p.rate}
              onClick={() => setRate(p.rate)}
              className={`px-4 py-2 rounded-full border-2 border-foreground text-sm font-semibold transition-colors ${
                rate === p.rate
                  ? "bg-secondary text-secondary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={async () => {
            trackEvent("spend_button_clicked", {
              tax_rate: rate,
              revenue_billions: parseFloat(revenue.toFixed(1)),
            });
            onSetRate(rate);
          }}
          className="bg-secondary text-secondary-foreground font-display text-2xl px-10 py-4 rounded-full hover:opacity-90 transition-all"
        >
          SPEND ${revenue.toFixed(1)}B →
        </motion.button>
      </motion.div>
    </section>
  );
};
