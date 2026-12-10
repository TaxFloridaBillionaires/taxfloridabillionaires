import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Head } from "@/components/Head";
import { billionaires, totalBillionaireWealth } from "@/data/gameData";
import { useLanguage } from "@/i18n";
import { billionaireText } from "@/i18n/data";
import { formatBillions, formatTrillions } from "@/i18n/lang";

interface RichestPeopleProps {
  variant?: "richest" | "top26";
  showReasons?: boolean;
}

const ranked = [...billionaires].sort((a, b) => b.netWorth - a.netWorth);
const HOME_GROWN = ["Born in FL (rare!)", "Florida-based", "Not reported"];
const transplants = ranked.filter((b) => !HOME_GROWN.includes(b.movedFrom)).length;

const RichestPeople = ({ variant = "richest", showReasons = true }: RichestPeopleProps) => {
  const { t, lang } = useLanguage();
  const r = t.richest;
  const isTop26 = variant === "top26";
  const worth = (n: number) => formatBillions(n, lang, Number.isInteger(n) ? 0 : 1);
  const top = billionaireText(ranked[0], lang);
  const canonical = isTop26
    ? "https://taxfloridabillionaires.com/billionaires-list"
    : "https://taxfloridabillionaires.com/richest-person-in-florida";
  const pageTitle = r.title(isTop26);
  const pageDescription = r.description(isTop26);
  const ogTitle = pageTitle;
  const ogDescription = pageDescription;
  const h1Text = r.h1(isTop26);

  const FAQ = [
    {
      q: r.q1(isTop26),
      a: r.a1({ name: ranked[0].name, worth: ranked[0].netWorth, source: top.source, city: ranked[0].city, from: top.movedFrom, year: top.movedYear, top26: isTop26 }),
    },
    {
      q: r.q2,
      a: r.a2(ranked.length, formatTrillions(totalBillionaireWealth, lang, true)),
    },
    {
      q: r.q3,
      a: r.a3,
    },
    {
      q: r.q4,
      a: r.a4,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        inLanguage: lang,
        name: r.listName(isTop26),
        description: r.listDescription(isTop26),
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        numberOfItems: ranked.length,
        itemListElement: ranked.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.name,
          description: `${billionaireText(b, lang).source} · ${worth(b.netWorth)} · ${b.city}, FL`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  useEffect(() => {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.text = JSON.stringify(jsonLd);
    document.head.appendChild(el);
    return () => {
      el.remove();
    };
  }, [isTop26, lang]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Head
        title={pageTitle}
        description={pageDescription}
        canonical={canonical}
        ogTitle={ogTitle}
        ogDescription={ogDescription}
        ogType="article"
      />

      <section className="max-w-5xl mx-auto px-4 pt-16 pb-10">
        <nav className="text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground underline underline-offset-4">
            {r.home}
          </Link>
          <span className="mx-2">/</span>
          <span>{r.crumb(isTop26)}</span>
        </nav>

        <h1 className="font-display text-5xl md:text-7xl text-foreground mb-4">
          {h1Text}
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          {r.introBefore(ranked.length)}
          <strong className="text-foreground">{formatTrillions(totalBillionaireWealth, lang, true)}</strong>
          {r.introAfter(transplants, ranked.length)}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
          {[
            { k: r.stats.tracked, v: `${ranked.length}` },
            { k: r.stats.combined, v: formatTrillions(totalBillionaireWealth, lang) },
            { k: r.stats.moved, v: `${transplants}` },
            { k: r.stats.incomeTax, v: "0%" },
          ].map((s) => (
            <div key={s.k} className="bg-card border border-border rounded-sm p-4">
              <div className="font-mono text-foreground text-2xl font-bold">{s.v}</div>
              <div className="text-sm text-muted-foreground">{s.k}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-12">
        <h2 className="font-display text-4xl md:text-5xl mb-6">
          {r.listHeading}
        </h2>

        {/* Mobile: stacked cards */}
        <ol className="md:hidden space-y-3">
          {ranked.map((b, i) => {
            const local = billionaireText(b, lang);
            return (
            <li key={b.name} className="border border-border rounded-sm p-4 bg-card/40">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-mono text-xs text-muted-foreground">#{i + 1}</div>
                  <div className="font-semibold break-words">
                    <span className="mr-2" aria-hidden="true">{b.emoji}</span>
                    {b.name}
                  </div>
                </div>
                <div className="font-mono text-foreground text-lg whitespace-nowrap">{worth(b.netWorth)}</div>
              </div>
              {showReasons && (
                <p className="text-sm text-muted-foreground italic mt-2">{local.whyMoved}</p>
              )}
              <dl className={`grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm ${showReasons ? "mt-3" : "mt-2"}`}>
                <dt className="text-muted-foreground">{r.source}</dt>
                <dd className="break-words">{local.source}</dd>
                <dt className="text-muted-foreground">{r.city}</dt>
                <dd>{b.city}</dd>
                <dt className="text-muted-foreground">{r.movedFrom}</dt>
                <dd>
                  {b.movedFrom === "Born in FL (rare!)" ? (
                    <span className="text-foreground">{r.bornInFlorida}</span>
                  ) : (
                    <span className="text-foreground">
                      {local.movedFrom}
                      {b.movedYear !== "Unknown" && b.movedYear !== "N/A" ? ` (${b.movedYear})` : ""}
                    </span>
                  )}
                </dd>
              </dl>
            </li>
            );
          })}
        </ol>

        <div className="hidden md:block overflow-x-auto border border-border rounded-sm">
          <table className="w-full text-left min-w-[720px]">

            <caption className="sr-only">
              {r.caption}
            </caption>
            <thead className="bg-card">
              <tr className="text-sm text-muted-foreground">
                <th scope="col" className="p-3">#</th>
                <th scope="col" className="p-3">{r.columns.name}</th>
                <th scope="col" className="p-3">{r.columns.netWorth}</th>
                <th scope="col" className="p-3">{r.columns.source}</th>
                <th scope="col" className="p-3">{r.columns.city}</th>
                <th scope="col" className="p-3">{r.movedFrom}</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((b, i) => {
                const local = billionaireText(b, lang);
                return (
                <tr key={b.name} className="border-t border-border align-top">
                  <td className="p-3 font-mono text-muted-foreground">{i + 1}</td>
                  <td className="p-3">
                    <span className="mr-2" aria-hidden="true">{b.emoji}</span>
                    <span className="font-semibold">{b.name}</span>
                    {showReasons && (
                      <div className="text-sm text-muted-foreground italic">{local.whyMoved}</div>
                    )}
                  </td>
                  <td className="p-3 font-mono text-foreground whitespace-nowrap">{worth(b.netWorth)}</td>
                  <td className="p-3 text-sm">{local.source}</td>
                  <td className="p-3 text-sm whitespace-nowrap">{b.city}</td>
                  <td className="p-3 text-sm whitespace-nowrap">
                    {b.movedFrom === "Born in FL (rare!)" ? (
                      <span className="text-foreground">{r.bornInFlorida}</span>
                    ) : (
                      <span className="text-foreground">
                        {local.movedFrom}
                        {b.movedYear !== "Unknown" && b.movedYear !== "N/A" ? ` (${b.movedYear})` : ""}
                      </span>
                    )}
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-12">
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          {r.whyHeading}
        </h2>
        <div className="space-y-4 text-muted-foreground max-w-3xl">
          <p>{r.why1}</p>
          <p>{r.why2}</p>
        </div>
        <Link
          to="/"
          className="inline-block mt-6 bg-primary text-primary-foreground font-display text-2xl px-8 py-3 rounded-sm tracking-wider hover:brightness-110 transition-all"
        >
          {r.tryCta}
        </Link>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-20">
        <h2 className="font-display text-4xl md:text-5xl mb-6">{r.faqHeading}</h2>
        <dl className="space-y-6 max-w-3xl">
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-lg text-foreground">{f.q}</dt>
              <dd className="text-muted-foreground mt-1">{f.a}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground mt-10">
          {r.footnote}
        </p>
      </section>
    </main>
  );
};

export default RichestPeople;
