// Turning deals into the board and the deal pages. Everything shown comes from data.js: no fetch, no
// placeholder, and a card's numbers are computed from its two prices so they always agree.

import { discountPercent, formatMoney, savingAmount, VERDICTS, verdictLabel } from "./pricing.js";
import { sameProduct } from "./filters.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function checkedLabel(iso) {
  const d = new Date(iso);
  return "Checked " + d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) +
    ", " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  return `<article class="card">
    <div class="card-top">
      <span class="tile" aria-hidden="true">${esc(deal.category.slice(0, 2).toUpperCase())}</span>
      <span class="store">${esc(deal.store)}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <h3><a href="#/deal/${esc(deal.id)}">${esc(deal.title)}</a></h3>
    <p class="prices"><span class="price">${formatMoney(deal.price)}</span> <span class="was">${formatMoney(deal.was)}</span>
    <span class="save">Save ${formatMoney(savingAmount(deal))}</span></p>
    <p class="verdict v-${esc(deal.verdict)}"><strong>${esc(verdictLabel(deal))}</strong> — ${esc(VERDICTS[deal.verdict].blurb)}</p>
    <p class="evidence">${esc(deal.evidence)}</p>
    <p class="meta">${esc(checkedLabel(deal.checked))} · Source: ${esc(deal.source)}</p>
    <p class="actions"><a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)}</a>
    <a class="details" href="#/deal/${esc(deal.id)}">Compare &amp; details</a></p>
  </article>`;
}

export function renderBoard(list, all) {
  if (list.length === 0) {
    return `<section class="board"><p class="empty">No deals match those filters yet. Loosen a filter — every deal on the board is listed under All categories and All stores.</p></section>`;
  }
  const cards = list.map(dealCard).join("\n");
  return `<section class="board" aria-label="Deals">
    <p class="count">Showing ${list.length} of ${all.length} checked deals</p>
    <div class="grid">${cards}</div>
  </section>`;
}

export function renderDetail(deal, all) {
  const pct = discountPercent(deal);
  const others = sameProduct(all, deal);
  const compare = others.length > 1
    ? `<section class="compare"><h3>Same product, other stores</h3>
       <table><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Off</th><th></th></tr></thead>
       <tbody>${others.map((d) => `<tr${d.id === deal.id ? ' class="here"' : ""}><td>${esc(d.store)}${d.id === deal.id ? " (this listing)" : ""}</td><td>${formatMoney(d.price)}</td><td>${formatMoney(d.was)}</td><td>-${discountPercent(d)}%</td><td><a href="${esc(d.url)}" target="_blank" rel="noopener">View</a></td></tr>`).join("")}</tbody></table>
       <p class="meta">Cheapest first: ${esc(others[0].store)} at ${formatMoney(others[0].price)} is the one to buy.</p></section>`
    : `<section class="compare"><h3>Same product, other stores</h3><p class="meta">Only one store on this board lists this product at a checked Black Friday price, so there is nothing to compare it with yet.</p></section>`;
  return `<article class="detail">
    <p><a href="#/">&larr; All deals</a></p>
    <div class="card-top"><span class="tile" aria-hidden="true">${esc(deal.category.slice(0, 2).toUpperCase())}</span>
    <span class="store">${esc(deal.store)}</span><span class="pct">-${pct}%</span></div>
    <h2>${esc(deal.title)}</h2>
    <p class="prices big"><span class="price">${formatMoney(deal.price)}</span> <span class="was">${formatMoney(deal.was)}</span>
    <span class="save">Save ${formatMoney(savingAmount(deal))}</span></p>
    <p class="verdict v-${esc(deal.verdict)}"><strong>${esc(verdictLabel(deal))}</strong> — ${esc(VERDICTS[deal.verdict].blurb)}</p>
    <p class="evidence">${esc(deal.evidence)}</p>
    <dl class="facts">
      <div><dt>Category</dt><dd>${esc(deal.category)}</dd></div>
      <div><dt>Store</dt><dd>${esc(deal.store)}</dd></div>
      <div><dt>Price checked</dt><dd>${esc(checkedLabel(deal.checked))}</dd></div>
      <div><dt>Read at</dt><dd>${esc(deal.source)}</dd></div>
    </dl>
    <p class="actions"><a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View this deal at ${esc(deal.store)}</a></p>
    ${compare}
  </article>`;
}
