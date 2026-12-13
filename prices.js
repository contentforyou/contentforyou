/* CFY prices. One file, three currencies. Change the numbers here and nowhere else.

   Each price is [low, high]. Use null if a currency has no price yet: the page then
   shows the USD price for that package, with the code "USD" next to it.
   draft: true shows a "Draft prices" note under the cards. Set it to false when final.
   The EUR and GBP numbers below are PLACEHOLDERS (USD x 0.92 and x 0.79, rounded to 10).
   Prices exclude VAT. */
window.CFY_PRICES = {
  updated: "2026-12-12",
  draft: true,
  vatNote: "Prices exclude VAT. Final amounts and VAT treatment are to be confirmed.",
  packages: [
    {
      id: "starter-ad",
      name: "Starter Ad",
      popular: true,
      includes: "One 15–30 s ad, 3 formats, voice-over, 2 revisions",
      price: { USD: [490, 890], EUR: [450, 820], GBP: [390, 700] }
    },
    {
      id: "social-pack",
      name: "Social Pack",
      includes: "10–20 clips in 9:16 and 1:1, captions, music",
      price: { USD: [1200, 2500], EUR: [1100, 2300], GBP: [950, 1980] }
    },
    {
      id: "brand-film",
      name: "Brand Film",
      includes: "60–120 s, script, score, voice-over, 3 cutdowns",
      price: { USD: [2500, 7500], EUR: [2300, 6900], GBP: [1980, 5920] }
    },
    {
      id: "short-film-or-episode",
      name: "Short Film or Episode",
      includes: "Short film up to 10 min, or an episode of 2–5 min. Characters, dialogue, sound design",
      price: { USD: [4000, 12000], EUR: [3680, 11040], GBP: [3160, 9480] }
    },
    {
      id: "monthly-retainer",
      name: "Monthly Retainer",
      per: "month",
      includes: "Ongoing content, priority slots, strategy call",
      price: { USD: [3000, 9000], EUR: [2760, 8280], GBP: [2370, 7110] }
    }
  ]
};
