import { $, el } from "../lib/dom.js";

/** Announced politely to screen readers through the live region. */
export function toast(message, link) {
  const region = $(".toasts") ?? document.body.appendChild(el("div", { class: "toasts", role: "status" }));
  const note = el("p", { class: "toast" }, el("span", {}, message), link && el("a", { href: link.href }, link.label));
  // Inside an open dialog the toast must join it, or it would sit behind it.
  ($("dialog[open]") ?? document.body).append(region);
  region.replaceChildren(note);
  setTimeout(() => note.remove(), 3500);
}
