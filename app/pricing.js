// Money and verdict maths: pure helpers every other file uses, so the numbers on a card always agree with
// the two prices in the data.

export function formatMoney(n) {
  return "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function discountPercent(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingAmount(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// The verdicts, best first, with the label and the short line the card shows.
export const VERDICTS = {
  "new-low": { rank: 0, label: "New low", blurb: "Lowest tracked price" },
  strong: { rank: 1, label: "Strong deal", blurb: "A deep, well-evidenced cut" },
  good: { rank: 2, label: "Good deal", blurb: "Worth it at this price" },
  modest: { rank: 3, label: "Modest discount", blurb: "Real, but small" },
};

export function verdictLabel(deal) {
  return VERDICTS[deal.verdict].label;
}

// One number for "best value first": the verdict leads, then the percentage off, then the dollars saved.
export function valueScore(deal) {
  return (3 - VERDICTS[deal.verdict].rank) * 1000 + discountPercent(deal) * 10 + Math.min(savingAmount(deal), 999) / 100;
}
