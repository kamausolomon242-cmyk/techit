/** Tap pill glide: one highlight that slides to the selected item. */
import { $, el } from "../lib/dom.js";

export function pillGroup(group, selected = '[aria-current="page"], [aria-pressed="true"]') {
  const glide = el("span", { class: "pill-glide", "aria-hidden": "true" });
  group.classList.add("pill-group");
  group.prepend(glide.cloneNode());
  const pill = group.firstChild;

  const moveTo = (target, animate = true) => {
    pill.hidden = !target;
    if (!target) return;
    const a = target.getBoundingClientRect();
    const b = group.getBoundingClientRect();
    pill.style.transition = animate ? "" : "none";
    pill.style.width = `${a.width}px`;
    pill.style.height = `${a.height}px`;
    pill.style.transform = `translate(${a.left - b.left - group.clientLeft}px, ${a.top - b.top - group.clientTop}px)`;
  };
  const sync = (animate) => moveTo($(selected, group), animate);

  new ResizeObserver(() => sync(false)).observe(group);
  document.fonts.ready.then(() => sync(false));
  return { moveTo, sync };
}
