/* CFY prices. One file, three currencies. Change the numbers here and nowhere else.

   Each price is [low, high]. Use null if a currency has no price yet: the page then
   shows the USD price for that package, with the code "USD" next to it.
   draft: true shows a "Draft prices" note under the cards. Set it to false when final.
   EUR and GBP are null until real prices are set; the page then offers USD only.
   Prices exclude VAT. */
window.CFY_PRICES = {
  updated: "2026-12-12",
  draft: false,
  vatNote: "Prices exclude applicable taxes.",
  packages: [
    {
      id: "starter-ad",
      name: "Starter Ad",
      popular: true,
      includes: "One 15–30 s ad, 3 formats, voice-over, 2 revisions",
      price: { USD: [490, 890], EUR: null, GBP: null }
    },
    {
      id: "social-pack",
      name: "Social Pack",
      includes: "10–20 clips in 9:16 and 1:1, captions, music",
      price: { USD: [1200, 2500], EUR: null, GBP: null }
    },
    {
      id: "brand-film",
      name: "Brand Film",
      includes: "60–120 s, script, score, voice-over, 3 cutdowns",
      price: { USD: [2500, 7500], EUR: null, GBP: null }
    },
    {
      id: "short-film-or-episode",
      name: "Short Film or Episode",
      includes: "Short film up to 10 min, or an episode of 2–5 min. Characters, dialogue, sound design",
      price: { USD: [4000, 12000], EUR: null, GBP: null }
    },
    {
      id: "monthly-retainer",
      name: "Monthly Retainer",
      per: "month",
      includes: "Ongoing content, priority slots, strategy call",
      price: { USD: [3000, 9000], EUR: null, GBP: null }
    }
  ]
};
