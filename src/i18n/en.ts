export interface HeroLine {
  text: string;
  /** Small red brush word in front of the line. */
  script?: string;
  font: "poster" | "display";
  size: string;
  /** The sun sits above this line. */
  sun?: boolean;
  /** Where the sun sits along that line when the default would hide it behind the line above. */
  sunLeft?: string;
}

export interface Heading {
  first: string;
  script?: string;
  second: string;
  /** Size of the second line when it is longer than the English one. */
  secondSize?: string;
}

export const en = {
  meta: {
    homeTitle: "Tax Florida Billionaires — Interactive Wealth Tax Simulator",
    homeDescription:
      "Discover how taxing Florida's billionaires could fund schools, healthcare, and housing. Try our interactive tax simulator and spending game.",
    homeOgDescription:
      "Set a wealth tax rate on Florida's billionaires, see exactly how much revenue it raises, then spend it on early childhood education, healthcare, housing and hurricane resilience.",
  },
  nav: {
    menu: "MENU",
    home: "Home",
    richest: "Richest People in Florida",
    close: "Close navigation panel",
    open: "Open navigation menu",
    language: "Language",
  },
  hero: {
    lines: [
      { text: "TAX", font: "poster", size: "clamp(5.5rem,27vw,13rem)" },
      { text: "FLORIDA", font: "poster", size: "clamp(3.3rem,16.2vw,9.5rem)", sun: true },
      { text: "BILLIONAIRES", font: "display", size: "clamp(3.3rem,15.6vw,8.75rem)" },
      { text: "FUND OUR FUTURE", script: "to", font: "display", size: "clamp(1.9rem,8.6vw,4.75rem)" },
    ] as HeroLine[],
    moved: "More than a dozen moved to Florida in recent years.",
    combined: "Their combined wealth:",
    /** Suffix on the big number, and a word shown under it when the suffix would be too long. */
    wealthSuffix: "T",
    wealthUnit: "",
    source: "Source",
    question: "How could a tax on 100 billionaires fund Florida's future?",
    cta: "LEARN MORE →",
    scroll: "or scroll to explore",
  },
  cards: {
    heading: { first: "MEET", script: "the", second: "TAX AVOIDERS" } as Heading,
    from: (place: string, year: string) => `From ${place} (${year})`,
    fromFlorida: "Actually from Florida!",
    seeMore: "SEE MORE",
    more: (n: number) => `${n} more`,
    showMore: (n: number) => `Show ${n} more billionaires`,
    cta: "NOW LET'S TAX THEM →",
  },
  tax: {
    heading: { first: "SET", script: "the", second: "TAX RATE" } as Heading,
    intro:
      "If Florida imposed a modest annual wealth tax on its billionaires, how much potential revenue would it generate?",
    annual: "annual wealth tax",
    sliderLabel: "Annual wealth tax rate",
    revenue: "Potential Annual Revenue Generated",
    presets: ["Modest 1%", "Warren Buffett's suggestion: 2%", "Bold 5%", "Ambitious 10%"],
    spend: (amount: string) => `SPEND ${amount} →`,
  },
  spend: {
    heading: { first: "SPEND", script: "the", second: "MONEY" } as Heading,
    spent: "SPENT:",
    left: "LEFT:",
    shareMine: "Share my budget",
    shareMineShort: "Share my budget",
    allocated: (percent: string) => `${percent}% allocated`,
    introBefore: "You have ",
    introAfter: (rate: number) => ` from a ${rate}% wealth tax.`,
    introQuestion: "How would you invest it in Florida?",
    startOver: "Start over",
    per: (cost: string, unit: string) => `${cost} per ${unit}`,
    decrease: (name: string, n: number) => `Decrease ${name} quantity by ${n}`,
    increase: (name: string, n: number) => `Increase ${name} quantity by ${n}`,
    shareHelp: "Share, copy a link to, or save an image of your budget.",
  },
  impact: {
    title: "Your funded Florida vision",
    allocated: "allocated",
    ofBudget: "of budget used",
    fundedBefore: "Funded by a ",
    fundedTax: (rate: number) => `${rate}% annual wealth tax`,
    fundedMiddle: " on 100 Florida billionaires who moved to ",
    fundedAvoid: "avoid",
    fundedAfter: " taxes.",
  },
  poster: {
    top: "TAX",
    topSize: 96,
    script: "the",
    scriptSize: 46,
    second: "BILLIONAIRES",
    secondSize: 56,
    to: "to",
    toRoom: 250,
    rate: (rate: number) => `${rate}% a year`,
    putToWork: (money: string) => `${money} put to work`,
    andMore: (n: number) => `and ${n} more`,
    doYours: "Do yours at",
  },
  share: {
    share: "Share",
    sharing: "Sharing…",
    copy: "Copy link",
    copied: "Copied",
    save: "Save image",
    saving: "Saving…",
    copyPrompt: "Copy this link",
    text: (rate: number, money: string, goesTo: string) =>
      `I'd tax Florida's billionaires ${rate}% a year and put ${money} into ${goesTo}. What would you fund?`,
  },
  shared: {
    title: "Someone's Florida budget",
    before: (rate: number) => `A ${rate}% yearly tax on Florida's billionaires, with `,
    after: " put to work.",
    makeOwn: "Make your own",
    change: "Change this one",
  },
  community: {
    title: "Community Input",
    suggest: "Suggest Something",
    suggestHint: "What else should the money fund?",
    join: "Join the Fight",
    joinText: "Want to keep pushing for billionaire accountability in the Sunshine State? Drop your email.",
    keep: "Keep in touch",
    already: "Already signed up! ✊",
    youreIn: "You're in! ✊",
    modalTitle: "SUGGEST A SPENDING IDEA",
    thanks: "Thanks for your idea!",
    review: "We'll review it for future updates.",
    question: "What should the money fund? *",
    placeholder: "e.g. Fund public transit expansion, create a statewide mental health hotline...",
    yourEmail: "Your email",
    optional: "(optional)",
    emailPlaceholder: "your@email.com",
    updates: "Get updates on the fight for billionaire accountability in FL.",
    submitting: "Submitting...",
    submit: "Submit Idea",
    errors: {
      check: "Please check your input and try again.",
      many: "Too many requests. Please wait a moment.",
      failed: "Submission failed. Please try again later.",
    },
  },
  footer: {
    disclaimer: "For entertainment and educational purposes only.",
    sourcedFrom: "Data sourced from",
    and: "and",
    forbes: "Net worth figures from Forbes as of January 2026.",
    madeBy: "Made with ❤️ by a Floridian.",
  },
  notFound: {
    message: "Oops! Page not found",
    home: "Return to Home",
  },
  richest: {
    title: (top26: boolean): string =>
      top26
        ? "Top 26 Wealthiest People in Florida (2026): Billionaires List"
        : "Richest People in Florida (2026): Billionaires List & Net Worth",
    description: (top26: boolean): string =>
      top26
        ? "See the top 26 wealthiest people in Florida ranked by net worth — Florida billionaires, their sources of wealth, and where they live."
        : "See the richest person in Florida and the full list of Florida billionaires ranked by net worth — plus where each one moved from and the taxes they left behind.",
    h1: (top26: boolean): string => (top26 ? "THE TOP 26 WEALTHIEST PEOPLE IN FLORIDA" : "THE RICHEST PEOPLE IN FLORIDA"),
    crumb: (top26: boolean): string => (top26 ? "Top 26 wealthiest people in Florida" : "Richest people in Florida"),
    listName: (top26: boolean): string => (top26 ? "Top 26 Wealthiest People in Florida" : "Richest People in Florida"),
    listDescription: (top26: boolean): string =>
      top26
        ? "Ranking of Florida's top 26 wealthiest billionaires by net worth."
        : "Ranking of Florida's wealthiest billionaires by net worth, including where each one moved from.",
    home: "Home",
    introBefore: (n: number) => `Florida's ${n} wealthiest residents control roughly `,
    introAfter: (moved: number, n: number) =>
      ` in net worth. ${moved} of these ${n} billionaires moved here from another state or country — Florida charges no income tax, no estate tax and no inheritance tax.`,
    stats: {
      tracked: "Billionaires tracked",
      combined: "Combined wealth",
      moved: "Moved from out of state",
      incomeTax: "State income tax",
    },
    listHeading: "FLORIDA BILLIONAIRES LIST, RANKED BY NET WORTH",
    source: "Source",
    city: "City",
    movedFrom: "Moved from",
    bornInFlorida: "Born in Florida",
    caption: "Florida billionaires ranked by net worth, with source of wealth, city and where they moved from.",
    columns: { name: "Name", netWorth: "Net worth", source: "Source of wealth", city: "Florida city" },
    whyHeading: "WHY FLORIDA COLLECTS NOTHING FROM THIS WEALTH",
    why1:
      "Florida has no personal income tax, no estate tax and no inheritance tax. That's the common thread in the relocation stories above: hedge fund and tech fortunes built in California, New York, Illinois and Connecticut, then re-domiciled to Miami and Palm Beach once the tax bill came due.",
    why2:
      "The result is a state that courts billionaires while its public schools rank near the bottom nationally in teacher pay — 47th out of 50 — and districts continue to close schools and cut classroom funding. A small annual levy on the wealth listed here could help reverse that underinvestment.",
    tryCta: "TRY THE TAX SIMULATOR →",
    faqHeading: "FREQUENTLY ASKED QUESTIONS",
    footnote:
      "Net worth figures are approximate and compiled from public billionaire trackers; they fluctuate with markets.",
    q1: (top26: boolean): string => (top26 ? "Who is the wealthiest person in Florida?" : "Who is the richest person in Florida?"),
    a1: (p: { name: string; worth: number; source: string; city: string; from: string; year: string; top26: boolean }) =>
      `${p.name} is the ${p.top26 ? "wealthiest" : "richest"} person in Florida, worth roughly $${p.worth} billion from ${p.source}. ${p.name} moved to ${p.city} from ${p.from} in ${p.year}.`,
    q2: "How many billionaires live in Florida?",
    a2: (n: number, total: string) =>
      `Forbes counted 138 billionaires living in Florida in October 2026. The ${n} tracked here hold about ${total} in combined net worth.`,
    q3: "Why do so many billionaires move to Florida?",
    a3: "Florida has no state income tax, no estate tax and no inheritance tax. Of the wealthiest residents tracked here, only one actually built their fortune in the state — the rest relocated from higher-tax states.",
    q4: "Where do Florida's billionaires live?",
    a4: "Most cluster in Miami, Miami Beach, Palm Beach and the barrier islands such as Indian Creek and Bal Harbour.",
  },
};

export type Dict = typeof en;
