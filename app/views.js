// Views: turn deals into HTML. No network, no side effects — pure rendering.

import { discountPct, money, verdictLabel } from "./data.js";

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function verdictBadge(deal) {
  return `<span class="verdict verdict-${deal.verdict}">${verdictLabel(deal.verdict)}</span>`;
}

export function cardHTML(deal) {
  const off = discountPct(deal);
  return `<article class="card">
    <h2><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h2>
    <div class="card-meta"><span class="store-badge">${esc(deal.store)}</span><span>${esc(deal.category)}</span></div>
    <div class="price-row">
      <span class="price-now">${money(deal.price)}</span>
      <span class="price-was">${money(deal.was)}</span>
      <span class="off-chip">−${off}%</span>
    </div>
    <div>${verdictBadge(deal)}</div>
    <p class="evidence">${esc(deal.evidence)}</p>
    <p class="checked-line">Checked ${esc(deal.checked.slice(0, 10))} · ${esc(deal.source)}</p>
    <div class="spacer"></div>
    <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
  </article>`;
}

export function listHTML(deals, total) {
  if (deals.length === 0) {
    return `<p class="result-line">No deals match those filters.</p>
    <div class="empty"><p><strong>Nothing here.</strong></p><p>Try clearing a filter or searching for something else.</p></div>`;
  }
  const shown = deals.length === total ? `${total} deals` : `${deals.length} of ${total} deals`;
  return `<p class="result-line">${shown} · sorted best first</p>
  <div class="deal-grid">${deals.map(cardHTML).join("")}</div>`;
}

export function detailHTML(deal) {
  const off = discountPct(deal);
  const rows = [
    ["Store", esc(deal.store)],
    ["Category", esc(deal.category)],
    ["Sale price", `<strong>${money(deal.price)}</strong>`],
    ["Usual price", money(deal.was)],
    ["You save", `${money(deal.was - deal.price)} (−${off}%)`],
    ["Verdict", `${verdictBadge(deal)} — ${esc(deal.evidence)}`],
    ["Price checked", `${esc(deal.checked.slice(0, 10))} about 01:00 UTC`],
    ["Price read from", esc(deal.source)],
  ];
  const compare = deal.alsoAt
    ? `<h2>Same product, other stores</h2>
    <table class="compare">
      <thead><tr><th>Store</th><th>Price</th></tr></thead>
      <tbody>${deal.alsoAt
        .map(
          (row, i) =>
            `<tr${i === 0 ? ' class="best"' : ""}><td>${esc(row.store)}</td><td>${money(row.price)}</td></tr>`,
        )
        .join("")}</tbody>
    </table>
    <p class="checked-line">Prices from the same round of checks, Nov 28, 2026.</p>`
    : "";
  return `<div class="detail">
    <a class="back" href="#/">← Back to all deals</a>
    <h1>${esc(deal.title)}</h1>
    <div class="card-meta"><span class="store-badge">${esc(deal.store)}</span><span>${esc(deal.category)}</span></div>
    <div class="price-row">
      <span class="price-now">${money(deal.price)}</span>
      <span class="price-was">${money(deal.was)}</span>
      <span class="off-chip">−${off}%</span>
    </div>
    <dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
    ${compare}
    <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
  </div>`;
}
