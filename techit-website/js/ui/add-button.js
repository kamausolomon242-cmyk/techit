import { el, swapIcon } from "../lib/dom.js";
import { cart } from "../store/cart-store.js";
import { toast } from "./toast.js";

export function addButton(product, { label } = {}) {
  if (product.price == null) return el("a", { class: "btn btn--ghost", href: "contact.html", "aria-label": `Ask about ${product.name}` }, "Ask us");
  const glyph = swapIcon("plus", "check");
  const button = el("button", { type: "button", class: label ? "btn" : "btn add", "aria-label": label ? false : `Add ${product.name} to cart` }, glyph, label);
  let timer;
  button.addEventListener("click", () => {
    cart.add(product.id);
    glyph.classList.add("is-on");
    clearTimeout(timer);
    timer = setTimeout(() => glyph.classList.remove("is-on"), 1400);
    toast(`${product.name} added to cart`, { href: "cart.html", label: "View cart" });
  });
  return button;
}
