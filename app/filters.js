// Searching, filtering and sorting the board, and finding the same product at other stores.

import { discountPercent, savingAmount, valueScore } from "./pricing.js";

export function categoriesIn(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesIn(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (f.category && d.category !== f.category) return false;
    if (f.store && d.store !== f.store) return false;
    if (f.minDiscount && discountPercent(d) < f.minDiscount) return false;
    if (f.verdict && d.verdict !== f.verdict) return false;
    return true;
  });
}

const SORTERS = {
  value: (a, b) => valueScore(b) - valueScore(a),
  percent: (a, b) => discountPercent(b) - discountPercent(a),
  saving: (a, b) => savingAmount(b) - savingAmount(a),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

export function sortDeals(deals, key) {
  return [...deals].sort(SORTERS[key] || SORTERS.value);
}

// Every listing of the same product, cheapest first: the cross-store comparison on a deal's page.
export function sameProduct(deals, deal) {
  return deals.filter((d) => d.product === deal.product).sort((a, b) => a.price - b.price);
}
