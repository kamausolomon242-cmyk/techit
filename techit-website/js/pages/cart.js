import "../app.js";
import { $, el, icon } from "../lib/dom.js";
import { money } from "../lib/format.js";
import { cart } from "../store/cart-store.js";
import { toast } from "../ui/toast.js";

const list = $("#cart-list");

function line({ product, quantity }) {
  const change = (amount) => cart.setQuantity(product.id, quantity + amount);
  const button = (name, label, onclick) => el("button", { type: "button", class: "icon-btn qty", "aria-label": `${label} ${product.name}`, "data-focus": `${product.id}-${name}`, onclick }, icon(name));
  return el("li", { class: "cart-item" },
    el("img", { src: product.image, alt: "", width: 88, height: 66 }),
    el("div", {}, el("h3", {}, product.name), el("p", {}, `${money(product.price)} each`), el("p", { class: "price" }, money(product.price * quantity))),
    el("div", { class: "cart-item__controls" },
      button("minus", "One fewer", () => change(-1)),
      el("output", { "aria-label": "Quantity" }, String(quantity)),
      button("plus", "One more", () => change(1)),
      el("button", { type: "button", class: "remove", "aria-label": `Remove ${product.name}`, onclick: () => { cart.remove(product.id); toast(`${product.name} removed`); } }, "Remove")));
}

cart.subscribe(() => {
  const focused = document.activeElement?.dataset.focus;
  const items = cart.items();
  list.replaceChildren(...items.map(line));
  $("#cart-empty").hidden = items.length > 0;
  $("#cart-summary").hidden = items.length === 0;
  $("#cart-total").textContent = money(cart.total());
  if (focused) $(`[data-focus="${focused}"]`)?.focus(); // keep keyboard users in place
});
