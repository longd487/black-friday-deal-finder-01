// Bargain Beacon: routing, search, filters and sort. The deals live in data.js;
// this file only decides which ones to show, in what order, on which page.

import { CATEGORIES, CHECKED_LABEL, STORES, deals, discountPct } from "./data.js";
import { detailHTML, listHTML } from "./views.js";

const app = document.getElementById("app");
const searchInput = document.getElementById("search");
const chipsBox = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort-select");
const clearButton = document.getElementById("clear-filters");
const statsBox = document.getElementById("stats");

const VERDICT_RANK = { "new-low": 0, strong: 1, routine: 2 };

const state = { q: "", category: "All", store: "All", minDiscount: 0, sort: "best" };

function readHashParams() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query ?? "");
  return { path: path || "", params };
}

function applyFilters(list) {
  const q = state.q.trim().toLowerCase();
  return list.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
}

function applySort(list) {
  const sorted = [...list];
  switch (state.sort) {
    case "discount":
      sorted.sort((a, b) => discountPct(b) - discountPct(a));
      break;
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "az":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      sorted.sort(
        (a, b) =>
          VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] ||
          discountPct(b) - discountPct(a),
      );
  }
  return sorted;
}

function renderStats() {
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  statsBox.innerHTML =
    `<span><strong>${deals.length} deals</strong></span><span>·</span>` +
    `<span><strong>${newLows} new lows</strong></span><span>·</span>` +
    `<span><strong>${STORES.length} stores</strong></span><span>·</span>` +
    `<span><strong>${CATEGORIES.length} categories</strong></span><span>·</span>` +
    `<span>Prices checked ${CHECKED_LABEL}</span>`;
}

function renderChips() {
  const cats = ["All", ...CATEGORIES];
  chipsBox.innerHTML = cats
    .map(
      (c) =>
        `<button type="button" class="chip" data-category="${c}" aria-pressed="${state.category === c}">${c}</button>`,
    )
    .join("");
  chipsBox.querySelectorAll(".chip").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      renderChips();
      render();
    });
  });
}

function renderStoreOptions() {
  storeSelect.innerHTML =
    `<option value="All">All stores</option>` +
    STORES.map((s) => `<option value="${s}">${s}</option>`).join("");
}

function render() {
  const { path } = readHashParams();
  const detail = path.match(/^deal\/([\w-]+)$/);
  if (detail) {
    const deal = deals.find((d) => d.id === detail[1]);
    app.innerHTML = deal ? detailHTML(deal) : `<div class="empty"><p><strong>Deal not found.</strong></p><p><a href="#/">Back to all deals</a></p></div>`;
    return;
  }
  app.innerHTML = listHTML(applySort(applyFilters(deals)), deals.length);
}

function readStateFromHash() {
  const { params } = readHashParams();
  if (params.get("min")) state.minDiscount = Number(params.get("min")) || 0;
  if (params.get("cat") && CATEGORIES.includes(params.get("cat"))) state.category = params.get("cat");
  if (params.get("store") && STORES.includes(params.get("store"))) state.store = params.get("store");
  if (params.get("sort")) state.sort = params.get("sort");
  if (params.get("q")) state.q = params.get("q");
}

function syncControls() {
  searchInput.value = state.q;
  storeSelect.value = state.store;
  discountSelect.value = String(state.minDiscount);
  sortSelect.value = state.sort;
}

searchInput.addEventListener("input", () => {
  state.q = searchInput.value;
  render();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  render();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  render();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});
clearButton.addEventListener("click", () => {
  state.q = "";
  state.category = "All";
  state.store = "All";
  state.minDiscount = 0;
  state.sort = "best";
  renderChips();
  syncControls();
  render();
});
window.addEventListener("hashchange", render);

readStateFromHash();
renderStats();
renderChips();
renderStoreOptions();
syncControls();
render();
