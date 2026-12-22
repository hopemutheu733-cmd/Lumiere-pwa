// Add to app.js (18+ / Adult Growth Mode integration)
const ADULT_BRIEF_PACK = [
  {
    category: "Financial Literacy",
    title: "Pay-Yourself-First Floor",
    tip: "Automate a small transfer to savings or a money-market fund on payday before discretionary spending starts."
  },
  {
    category: "Financial Literacy",
    title: "Emergency Runway Math",
    tip: "Multiply bare-bones monthly rent, groceries, transit, and utilities by 3. That number—not lifestyle spending—is your first safety target."
  },
  {
    category: "Career & Leverage",
    title: "Written Weekly Wins",
    tip: "Spend 5 minutes Friday logging measurable outcomes and decisions; it compounds into stronger negotiations and portfolios."
  },
  {
    category: "Life Admin",
    title: "Document & Policy Check",
    tip: "Keep digital copies of IDs, contracts, and receipts in one encrypted folder, and review notice periods before signing renewals."
  },
  {
    category: "Decision Hygiene",
    title: "Opportunity Cost Check",
    tip: "Compare any new monthly commitment against an annualised total so small recurring charges stay visible."
  }
];

function getDailyAdultBrief() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / 86400000);
  const pick = ADULT_BRIEF_PACK[dayOfYear % ADULT_BRIEF_PACK.length];
  return {
    date: now.toISOString().slice(0, 10),
    ...pick
  };
}

function renderAdultDailyCard(containerId = "adultGrowthCard") {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!isAdultMode) {
    el.hidden = true;
    return;
  }
  const brief = getDailyAdultBrief();
  el.hidden = false;
  el.innerHTML = `
    <div class="section-head">
      <h3>Daily Adult Growth Brief</h3>
      <span class="pill">${brief.date} • ${brief.category}</span>
    </div>
    <p style="margin:8px 0 4px;font-weight:700;">${brief.title}</p>
    <p class="muted-small">${brief.tip}</p>
  `;
}
