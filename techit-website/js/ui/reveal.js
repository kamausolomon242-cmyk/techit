/** Reveal with masks as blocks scroll into view. */
import { $$ } from "../lib/dom.js";

export function reveal() {
  // Watch the parent: a fully clipped element never counts as intersecting.
  for (const node of $$("[data-reveal]")) {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add("is-revealed");
      watcher.disconnect();
    });
    watcher.observe(node.parentElement);
  }
}
