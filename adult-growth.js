const ADULT_DAILY_PACK = [
  {
    category: "Financial Literacy",
    title: "The 50/30/20 Baseline",
    tip: "Group take-home pay into Needs (rent, food, transport, utilities), Wants, and Savings/Debt payoff. In high-cost months, cap Wants first before cutting emergency reserves."
  },
  {
    category: "Financial Literacy",
    title: "Sinking Funds Over Surprise Bills",
    tip: "Create separate buckets for irregular adult expenses—annual insurance, car servicing, medical co-pays, and exams—so one invoice doesn't wipe out your checking balance."
  },
  {
    category: "Financial Literacy",
    title: "High-Interest Debt Avalanche",
    tip: "Pay minimums on every account, then throw extra cash at the highest-APR balance first. Even a 2% fee on revolving credit compounds faster than most starter investments."
  },
  {
    category: "Career & Leverage",
    title: "Brag Doc & Scope Log",
    tip: "Keep a running note of shipped projects, metrics, and blockers solved. When review or job-hunt season arrives, you already have concrete proof instead of guessing."
  },
  {
    category: "Life Admin",
    title: "Frictionless Renewal Calendar",
    tip: "Set reminders 14 days before ID/passport renewals, lease notices, subscriptions, and tax/filing deadlines so late penalties never eat your budget."
  },
  {
    category: "Decision Hygiene",
    title: "48-Hour Purchase Pause",
    tip: "For non-essential buys above your personal threshold, wait 48 hours and calculate hours-worked cost. Impulse drops sharply once novelty fades."
  },
  {
    category: "Resilience",
    title: "Starter Buffer Rule",
    tip: "Before chasing complex returns, build 1 month of core bills in an instant-access account, then scale toward 3–6 months as income stabilizes."
  }
];

function getDayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / 86400000);
}

export function getDailyAdultBrief(date = new Date()) {
  const dayIndex = getDayOfYear(date);
  const primary = ADULT_DAILY_PACK[dayIndex % ADULT_DAILY_PACK.length];
  const secondary = ADULT_DAILY_PACK[(dayIndex + 3) % ADULT_DAILY_PACK.length];
  const isoDate = date.toISOString().slice(0, 10);

  return {
    date: isoDate,
    primary,
    secondary,
    checklist: [
      "Audit one recurring charge or subscription.",
      "Log today's top career or study deliverable.",
      "Confirm upcoming bill/renewal due dates."
    ]
  };
}
