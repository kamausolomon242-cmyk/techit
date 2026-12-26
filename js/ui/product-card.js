import { el } from "../lib/dom.js";
import { priceLabel } from "../lib/format.js";
import { addButton } from "./add-button.js";
import { expandProduct } from "./expand.js";

export function productCard(product) {
  const media = el("button", { type: "button", class: "product__media", "aria-label": `View details of ${product.name}` },
    el("img", { src: product.image, alt: product.name, width: 400, height: 300, loading: "lazy" }));
  const card = el("article", { class: "product" },
    media,
    el("h3", {}, product.name),
    el("p", {}, product.description),
    el("div", { class: "product__foot" }, el("span", { class: "price" }, priceLabel(product)), addButton(product)));
  media.addEventListener("click", () => expandProduct(product, card));
  return card;
}
