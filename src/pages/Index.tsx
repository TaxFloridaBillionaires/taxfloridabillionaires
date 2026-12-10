import { useState, useRef, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Head } from "@/components/Head";
import { HeroSection } from "@/components/HeroSection";
import { BillionaireCards } from "@/components/BillionaireCards";
import { TaxSlider } from "@/components/TaxSlider";
import { SpendingGame } from "@/components/SpendingGame";
import { SharedBudget } from "@/components/SharedBudget";
import { totalBillionaireWealth } from "@/data/gameData";
import { decodeBudget, decodeSavedBudget, shortCodeFrom, type Purchases } from "@/lib/budgetShare";
import { loadSavedBudget } from "@/lib/savedBudgets";
import { trackEvent } from "@/lib/publicSubmit";

const useScrollTracker = (ref: React.RefObject<HTMLDivElement | null>, eventName: string) => {
  const tracked = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !tracked.current) {
          tracked.current = true;
          trackEvent(eventName);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, eventName]);
};

const Index = () => {
  const [taxRate, setTaxRate] = useState<number | null>(null);
  // A budget opened from a shared link: short (?s=code) or long (?rate=...&b=...)
  const [params, setParams] = useSearchParams();
  const code = useMemo(() => shortCodeFrom(params), [params]);
  const [saved, setSaved] = useState<{ code: string; budget: ReturnType<typeof decodeBudget> } | null>(null);
  useEffect(() => {
    if (!code) return;
    let live = true;
    loadSavedBudget(code).then((record) => {
      if (live) setSaved({ code, budget: record ? decodeSavedBudget(record, totalBillionaireWealth) : null });
    });
    return () => {
      live = false;
    };
  }, [code]);
  const shared = useMemo(
    () => (code ? (saved?.code === code ? saved.budget : null) : decodeBudget(params, totalBillionaireWealth)),
    [code, saved, params],
  );
  const [seed, setSeed] = useState<{ purchases: Purchases; key: number } | null>(null);
  const billionaireRef = useRef<HTMLDivElement>(null);
  const taxRef = useRef<HTMLDivElement>(null);
  const spendRef = useRef<HTMLDivElement>(null);

  useScrollTracker(billionaireRef, "scroll_billionaire_cards");
  useScrollTracker(taxRef, "scroll_tax_slider");
  useScrollTracker(spendRef, "scroll_spending_game");

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Head
        title="Tax Florida Billionaires — Interactive Wealth Tax Simulator"
        description="Discover how taxing Florida's billionaires could fund schools, healthcare, and housing. Try our interactive tax simulator and spending game."
        canonical="https://taxfloridabillionaires.com/"
        ogTitle="Tax Florida Billionaires — Interactive Wealth Tax Simulator"
        ogDescription="Set a wealth tax rate on Florida's billionaires, see exactly how much revenue it raises, then spend it on early childhood education, healthcare, housing and hurricane resilience."
      />
      <div>
        {shared && (
          <SharedBudget
            rate={shared.rate}
            purchases={shared.purchases}
            onMakeOwn={() => {
              trackEvent("shared_budget_make_own");
              setParams({}, { replace: true });
              window.scrollTo({ top: 0 });
            }}
            onChangeThis={() => {
              trackEvent("shared_budget_change_this");
              setTaxRate(shared.rate);
              setSeed({ purchases: shared.purchases, key: Date.now() });
              setParams({}, { replace: true });
              setTimeout(() => scrollTo(spendRef), 100);
            }}
          />
        )}

        <HeroSection onStart={() => scrollTo(billionaireRef)} />

      <div ref={billionaireRef}>
        <BillionaireCards onContinue={() => scrollTo(taxRef)} />
      </div>

      <div ref={taxRef}>
        <TaxSlider onSetRate={(rate) => {
          setTaxRate(rate);
          setTimeout(() => scrollTo(spendRef), 100);
        }} />
      </div>

      {taxRate !== null && (
        <div ref={spendRef}>
          <SpendingGame key={seed?.key ?? "own"} taxRate={taxRate} initialPurchases={seed?.purchases} />
        </div>
      )}

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border text-center">
        <p className="text-muted-foreground text-xs max-w-lg mx-auto">
          <strong className="text-foreground">For entertainment and educational purposes only.</strong> Data sourced from{" "}
          <a href="https://billionairereporter.com/list-floridas-billionaires/" className="text-foreground underline" target="_blank" rel="noopener">Billionaire Reporter</a>,{" "}
          <a href="https://stacker.com/stories/florida/richest-billionaires-florida" className="text-foreground underline" target="_blank" rel="noopener">Stacker/Forbes</a>,{" "}
          <a href="https://www.wusf.org/health-news-florida/2025-04-08/medicaid-cuts-could-put-3-billion-hole-florida-economy-study" className="text-foreground underline" target="_blank" rel="noopener">WUSF/Commonwealth Fund</a>,{" "}
          <a href="https://www.palmbeachpost.com/" className="text-foreground underline" target="_blank" rel="noopener">Palm Beach Post</a>, and{" "}
          <a href="https://www.realtor.com/news/trends/larry-ellison-hawaii-manalapan-fl-estate-donald-trump/" className="text-foreground underline" target="_blank" rel="noopener">Realtor.com</a>.
          Net worth figures from Forbes as of January 2026.
        </p>
        <p className="text-muted-foreground/50 text-xs mt-3">Made with ❤️ by a Floridian.</p>
        <a
          href="https://instagram.com/taxfloridabillionaires"
          target="_blank"
          rel="noopener"
          className="inline-block mt-3 px-4 py-1.5 bg-primary text-primary-foreground text-xs font-bold rounded hover:opacity-90 transition-opacity"
        >
          @taxfloridabillionaires
        </a>
      </footer>
      </div>
    </div>
  );
};

export default Index;
