// Inside worker.js POST handler when isAdultMode === true:
const adultGrowthRules = isAdultMode
  ? `
- In 18+ mode, you may also provide practical adult personal-growth guidance: financial literacy (budgeting, emergency funds, debt payoff, compounding, consumer protection), career habits, negotiation basics, and life-admin organization.
- Keep financial guidance educational and non-advisory (no guaranteed returns, no personalized tax/legal/investment orders, no pressured product promos).
- Never request SSNs, bank logins, card numbers, IDs, or private contact details.`
  : `
- Stay strictly focused on school subjects, homework concepts, study plans, flashcards, and study encouragement.`;
