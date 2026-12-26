/** Expand with the same element: the dialog grows out of the card that was tapped. */
import { el, icon } from "../lib/dom.js";
import { priceLabel } from "../lib/format.js";
import { addButton } from "./add-button.js";

const morph = (dialog, from, reverse) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();
  const to = dialog.getBoundingClientRect();
  const start = {
    transform: `translate(${from.left + from.width / 2 - to.left - to.width / 2}px, ${from.top + from.height / 2 - to.top - to.height / 2}px) scale(${from.width / to.width}, ${from.height / to.height})`,
    opacity: .4,
  };
  const frames = [start, { transform: "none", opacity: 1 }];
  if (reverse) frames.reverse();
  return dialog.animate(frames, { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" }).finished;
};

export function expandProduct(product, card) {
  const titleId = `detail-${product.id}`;
  const closeBtn = el("button", { type: "button", class: "btn btn--ghost" }, icon("close"), "Close");
  const dialog = el("dialog", { class: "detail", "aria-labelledby": titleId },
    el("div", { class: "detail__media" }, el("img", { src: product.image, alt: product.name, width: 400, height: 300 })),
    el("div", { class: "detail__body" },
      el("h2", { id: titleId }, product.name),
      el("p", {}, product.description),
      el("p", { class: "price" }, priceLabel(product)),
      el("div", { class: "detail__actions" }, addButton(product, { label: "Add to cart" }), closeBtn)));

  const close = async () => {
    await morph(dialog, card.getBoundingClientRect(), true);
    dialog.close();
  };
  closeBtn.addEventListener("click", close);
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  dialog.addEventListener("click", (e) => e.target === dialog && close());
  dialog.addEventListener("close", () => dialog.remove());

  document.body.append(dialog);
  dialog.showModal();
  morph(dialog, card.getBoundingClientRect());
}
