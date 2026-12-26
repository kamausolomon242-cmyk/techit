import "../app.js";
import { $, $$, el } from "../lib/dom.js";
import { PRODUCTS, CATEGORIES } from "../data/products.js";
import { productCard } from "../ui/product-card.js";
import { pillGroup } from "../ui/pill.js";

const filters = $("#filters");
const list = $("#product-list");
const options = [{ id: "all", label: "All" }, ...CATEGORIES];

filters.append(...options.map((c) => el("button", { type: "button", "data-id": c.id, "aria-pressed": "false" }, c.label)));
const pill = pillGroup(filters);

function show(id) {
  const chosen = options.some((o) => o.id === id) ? id : "all";
  $$("button", filters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === chosen)));
  pill.sync();
  const found = PRODUCTS.filter((p) => chosen === "all" || p.category === chosen);
  list.replaceChildren(...found.map(productCard));
  $("#result-count").textContent = `${found.length} products shown`;
}

filters.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (button) show(button.dataset.id);
});
show(location.hash.slice(1));
window.addEventListener("hashchange", () => show(location.hash.slice(1)));
