// Wiring: the controls, the hash routes and the board. The route is #/ for the board (with the filters in
// its query, so a filtered board can be linked and screenshotted) and #/deal/<id> for one deal's page.

import { CHECKED_ON, deals } from "./data.js";
import { applyFilters, categoriesIn, sortDeals, storesIn } from "./filters.js";
import { discountPercent } from "./pricing.js";
import { renderBoard, renderDetail } from "./render.js";

const app = document.getElementById("app");
const els = {
  q: document.getElementById("q"),
  category: document.getElementById("category"),
  store: document.getElementById("store"),
  minDiscount: document.getElementById("min-discount"),
  verdict: document.getElementById("verdict"),
  sort: document.getElementById("sort"),
  stats: document.getElementById("stats"),
};

function fillSelect(el, values, allLabel) {
  el.innerHTML = `<option value="">${allLabel}</option>` + values.map((v) => `<option value="${v}">${v}</option>`).join("");
}
fillSelect(els.category, categoriesIn(deals), "All categories");
fillSelect(els.store, storesIn(deals), "All stores");

const biggest = deals.reduce((a, b) => (discountPercent(a) > discountPercent(b) ? a : b));
els.stats.textContent = `${deals.length} deals checked · ${storesIn(deals).length} stores · biggest cut ${discountPercent(biggest)}% (${biggest.title}) · prices checked ${CHECKED_ON}`;

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  return { path, params: new URLSearchParams(query || "") };
}

function currentFilters(params) {
  return {
    q: params.get("q") || "",
    category: params.get("cat") || "",
    store: params.get("store") || "",
    minDiscount: Number(params.get("min") || 0),
    verdict: params.get("verdict") || "",
    sort: params.get("sort") || "value",
  };
}

function syncControls(f) {
  els.q.value = f.q;
  els.category.value = f.category;
  els.store.value = f.store;
  els.minDiscount.value = String(f.minDiscount);
  els.verdict.value = f.verdict;
  els.sort.value = f.sort;
}

function pushFilters() {
  const p = new URLSearchParams();
  if (els.q.value) p.set("q", els.q.value);
  if (els.category.value) p.set("cat", els.category.value);
  if (els.store.value) p.set("store", els.store.value);
  if (els.minDiscount.value !== "0") p.set("min", els.minDiscount.value);
  if (els.verdict.value) p.set("verdict", els.verdict.value);
  if (els.sort.value !== "value") p.set("sort", els.sort.value);
  const qs = p.toString();
  location.hash = "#/" + (qs ? "?" + qs : "");
}

for (const el of [els.q, els.category, els.store, els.minDiscount, els.verdict, els.sort]) {
  el.addEventListener("input", pushFilters);
  el.addEventListener("change", pushFilters);
}

function route() {
  const { path, params } = parseHash();
  const detail = path.match(/^\/deal\/(.+)$/);
  document.getElementById("controls").style.display = detail ? "none" : "";
  if (detail) {
    const deal = deals.find((d) => d.id === decodeURIComponent(detail[1]));
    app.innerHTML = deal ? renderDetail(deal, deals) : `<p class="empty">That deal is not on the board. <a href="#/">See all deals</a>.</p>`;
    return;
  }
  const f = currentFilters(params);
  syncControls(f);
  app.innerHTML = renderBoard(sortDeals(applyFilters(deals, f), f.sort), deals);
}

window.addEventListener("hashchange", route);
route();
