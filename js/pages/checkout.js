import "../app.js";
import { $, $$, el } from "../lib/dom.js";
import { money } from "../lib/format.js";
import { PAYMENT_METHODS } from "../data/payment-methods.js";
import { cart } from "../store/cart-store.js";
import { field, validateForm } from "../ui/form.js";
import { pillGroup } from "../ui/pill.js";

const tabs = $("#methods");
const slot = $("#method-slot");
const status = $("#pay-status");
tabs.append(...PAYMENT_METHODS.map((m) => el("button", { type: "button", "data-id": m.id, "aria-pressed": "false" }, m.label)));
const pill = pillGroup(tabs);

function choose(id) {
  const method = PAYMENT_METHODS.find((m) => m.id === id);
  $$("button", tabs).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
  pill.sync();
  status.textContent = "";

  const form = el("form", { class: "form" },
    ...method.fields.map((f) => field(f, method.id)),
    el("button", { class: "btn btn--moss", type: "submit" }, `Pay with ${method.label}`));
  validateForm(form, Object.fromEntries(method.fields.map((f) => [f.name, f.rules])), (values) => {
    status.textContent = cart.total()
      ? method.confirm(values, money(cart.total()))
      : "Your cart is empty. Add a product before paying.";
  });
  slot.replaceChildren(el("p", {}, method.description), form);
}

tabs.addEventListener("click", (e) => e.target.closest("button") && choose(e.target.closest("button").dataset.id));
choose(PAYMENT_METHODS[0].id);

cart.subscribe(() => {
  $("#pay-total").textContent = money(cart.total());
  $("#pay-lines").replaceChildren(...cart.items().map((l) => el("li", {}, `${l.quantity} × ${l.product.name}: ${money(l.product.price * l.quantity)}`)));
});
