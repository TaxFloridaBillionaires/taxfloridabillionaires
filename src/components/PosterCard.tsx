import { forwardRef } from "react";
import { budgetCopyFor, budgetType, formatMoney, impactLines, totalSpent, type Purchases } from "@/lib/budgetShare";
import { useLanguage } from "@/i18n";

interface PosterCardProps {
  purchases: Purchases;
  taxRate: number;
}

// Sizes are written for a 360px-wide poster and scale with the card's own width,
// so the same markup works on screen and as a 1080x1920 image.
const u = (px: number) => `${(px / 360) * 100}cqw`;

// Largest size (in 360-wide px) at which a condensed line still fits the poster.
const fit = (text: string, max: number, room = 312) => Math.min(max, room / (text.length * 0.54));

export const PosterCard = forwardRef<HTMLDivElement, PosterCardProps>(({ purchases, taxRate }, ref) => {
  const { t, lang } = useLanguage();
  const p = t.poster;
  const copy = budgetCopyFor(lang)[budgetType(purchases)];
  const lines = impactLines(purchases, lang);
  const shown = lines.slice(0, 4);
  const more = lines.length - shown.length;
  const [lineOne, lineTwo] = copy.posterLines;

  return (
    <div
      ref={ref}
      data-testid="poster-card"
      className="w-full bg-background text-foreground overflow-hidden"
      style={{ aspectRatio: "9 / 16", containerType: "inline-size" }}
    >
      <div className="h-full flex flex-col">
        <div className="flex-1 min-h-0 flex flex-col" style={{ padding: `${u(22)} ${u(24)} ${u(10)}` }}>
          {/* Headline */}
          <div>
            <div className="flex items-start">
              <span className="font-poster whitespace-nowrap" style={{ fontSize: u(p.topSize) }}>{p.top}</span>
              {p.script && (
                <span className="font-script whitespace-nowrap" style={{ fontSize: u(p.scriptSize), marginLeft: u(6), marginTop: u(4) }}>{p.script}</span>
              )}
            </div>
            <div className="font-display whitespace-nowrap" style={{ fontSize: u(p.secondSize), lineHeight: 0.92, marginTop: u(p.topSize < 90 ? 6 : 0) }}>
              {p.second}
            </div>
            <div className="flex items-baseline whitespace-nowrap" style={{ marginTop: u(8) }}>
              <span className="font-script" style={{ fontSize: u(38), marginRight: u(8) }}>{p.to}</span>
              <span className="font-display" style={{ fontSize: u(fit(lineOne, 46, p.toRoom)), lineHeight: 0.95 }}>{lineOne}</span>
            </div>
            {/* Last line: red underline under the words, then a big brush exclamation mark.
                Sized as if the mark were one more letter, so it never runs off the poster. */}
            <div
              className="font-display whitespace-nowrap flex items-end"
              style={{ fontSize: u(fit(`${lineTwo}!`, 70, 300)), lineHeight: 0.9, paddingBottom: u(12) }}
            >
              <span className="relative">
                {lineTwo}
                <span
                  aria-hidden
                  className="absolute left-0 right-0 bg-rally rounded-full"
                  style={{ bottom: u(-9), height: u(7), transform: "rotate(-0.6deg)" }}
                />
              </span>
              <span className="font-script inline-block" style={{ fontSize: "1.45em", lineHeight: 0.62, marginLeft: u(5) }}>
                !
              </span>
            </div>
          </div>

          <div className="bg-border" style={{ height: u(2), margin: `${u(12)} 0 ${u(10)}` }} />

          {/* The numbers */}
          <div className="flex justify-between font-display" style={{ fontSize: u(19) }}>
            <span>{p.rate(taxRate)}</span>
            <span>{p.putToWork(formatMoney(totalSpent(purchases), lang))}</span>
          </div>

          <div className="flex-1 min-h-0 flex flex-col justify-center" style={{ gap: u(7), marginTop: u(8) }}>
            {shown.map((line) => (
              <div key={line.item.id} className="flex items-center" style={{ gap: u(10) }}>
                <span style={{ fontSize: u(26), lineHeight: 1 }}>{line.item.emoji}</span>
                <div className="min-w-0">
                  <div className="font-display" style={{ fontSize: u(22), lineHeight: 1 }}>
                    {line.total.toLocaleString()} {line.label}
                  </div>
                  <div className="font-body text-muted-foreground truncate" style={{ fontSize: u(12), lineHeight: 1.3 }}>
                    {line.name}
                  </div>
                </div>
              </div>
            ))}
            {more > 0 && (
              <div className="font-body font-semibold text-muted-foreground" style={{ fontSize: u(12) }}>
                {p.andMore(more)}
              </div>
            )}
          </div>
        </div>

        {/* Red band */}
        <div className="shrink-0 bg-primary text-primary-foreground flex items-center justify-center" style={{ gap: u(8), padding: `${u(13)} ${u(14)}` }}>
          <span className="font-display" style={{ fontSize: u(18) }}>{p.doYours}</span>
          <span
            className="font-display bg-secondary text-secondary-foreground rounded-full"
            style={{ fontSize: u(14), padding: `${u(6)} ${u(11)}` }}
          >
            taxfloridabillionaires.com
          </span>
        </div>
      </div>
    </div>
  );
});
PosterCard.displayName = "PosterCard";
