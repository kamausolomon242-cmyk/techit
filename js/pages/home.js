import "../app.js";
import { $, el, icon } from "../lib/dom.js";
import { money } from "../lib/format.js";
import { PRODUCTS, CATEGORIES } from "../data/products.js";
import { PAYMENT_METHODS } from "../data/payment-methods.js";
import { cart } from "../store/cart-store.js";
import { productCard } from "../ui/product-card.js";
import { rubberband } from "../ui/rubberband.js";
import { logo } from "../ui/layout.js";
import { contours } from "../ui/contours.js";

const track = $("#featured");
track.append(...PRODUCTS.filter((p) => p.featured).map(productCard));
rubberband(track);
const step = (dir) => track.scrollBy({ left: dir * track.firstElementChild.offsetWidth, behavior: "smooth" });
for (const [dir, name, label] of [[-1, "left", "Previous products"], [1, "right", "Next products"]]) {
  $("#rail-controls").append(el("button", { type: "button", class: "icon-btn", "aria-label": label, onclick: () => step(dir) }, icon(name)));
}

$("#count-categories").textContent = CATEGORIES.length;
$("#count-payments").textContent = PAYMENT_METHODS.length;
cart.subscribe(() => { $("#hero-total").textContent = money(cart.total()); });

// Opening screen, once per visit. Entering also unlocks the logo sound.
let seen = false;
try { seen = sessionStorage.getItem("techit.intro"); } catch { /* show it */ }
if (!seen) {
  const canvas = el("canvas", { "aria-hidden": "true" });
  const enter = el("button", { type: "button", class: "btn" }, "Enter the shop");
  const intro = el("dialog", { class: "intro contour-box on-dark", "aria-label": "Welcome" }, canvas, logo(), enter);
  Object.assign(intro.style, { width: "100%", height: "100%", maxWidth: "none", maxHeight: "none", border: "0" });
  const leave = () => {
    intro.classList.add("is-leaving");
    setTimeout(() => intro.close(), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 800);
  };
  enter.addEventListener("click", leave);
  intro.addEventListener("cancel", (e) => { e.preventDefault(); leave(); });
  intro.addEventListener("close", () => {
    intro.remove();
    try { sessionStorage.setItem("techit.intro", "1"); } catch { /* fine */ }
  });
  document.body.append(intro);
  intro.showModal();
  enter.focus();
  contours(canvas);
}
