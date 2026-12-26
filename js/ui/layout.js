/** Shared header and footer, so navigation is written once. */
import { SHOP, NAV } from "../config.js";
import { $, $$, el, icon, swapIcon } from "../lib/dom.js";
import { cart } from "../store/cart-store.js";
import { auth } from "../store/auth-store.js";
import { pillGroup } from "./pill.js";
import { sound, attachLogoSound } from "./sound.js";
import { contours } from "./contours.js";

export const logo = () => {
  const link = el("a", { class: "logo", href: "index.html", "aria-label": `${SHOP.name} home` },
    SHOP.name, el("span", { class: "logo__dot", "aria-hidden": "true" }));
  attachLogoSound(link);
  return link;
};

const currentPage = () => location.pathname.split("/").pop() || "index.html";
const navList = () => el("ul", {}, NAV.map((n) =>
  el("li", {}, el("a", { href: n.href, "aria-current": n.href === currentPage() ? "page" : false }, n.label))));

function renderHeader(header) {
  const user = auth.current();
  const badge = el("span", { class: "badge", "aria-hidden": "true" });
  const cartLink = el("a", { class: "icon-btn", href: "cart.html" }, icon("cart"), badge);
  const soundBtn = el("button", { type: "button", class: "icon-btn", "aria-label": "Mute logo sound", "aria-pressed": String(sound.muted) }, swapIcon("sound", "mute"));
  const menuBtn = el("button", { type: "button", class: "icon-btn menu-btn", "aria-label": "Menu", "aria-expanded": "false", "aria-controls": "main-nav" }, swapIcon("menu", "close"));
  const nav = el("nav", { class: "nav", id: "main-nav", "aria-label": "Main" }, navList());
  const bar = el("div", { class: "bar" },
    el("div", { class: "bar__row" }, logo(), soundBtn,
      el("a", { class: "icon-btn", href: "account.html", "aria-label": user ? `Account: ${user.username}` : "Log in or register" }, icon("user")),
      cartLink, menuBtn),
    nav);
  header.append(bar);

  soundBtn.firstChild.classList.toggle("is-on", sound.muted);
  soundBtn.addEventListener("click", () => {
    sound.toggle();
    soundBtn.setAttribute("aria-pressed", String(sound.muted));
    soundBtn.firstChild.classList.toggle("is-on", sound.muted);
  });

  const setMenu = (open) => {
    bar.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.firstChild.classList.toggle("is-on", open);
  };
  menuBtn.addEventListener("click", () => setMenu(!bar.classList.contains("is-open")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bar.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); }
  });

  const pill = pillGroup($("ul", nav));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => pill.moveTo(a)));

  cart.subscribe(() => {
    const n = cart.count();
    badge.textContent = n;
    badge.hidden = n === 0;
    cartLink.setAttribute("aria-label", `Cart, ${n} item${n === 1 ? "" : "s"}`);
  });
}

function renderFooter(footer) {
  const canvas = el("canvas", { "aria-hidden": "true" });
  footer.classList.add("contour-box", "on-dark");
  footer.append(canvas, el("div", { class: "wrap" },
    logo(),
    el("nav", { "aria-label": "Footer" }, navList()),
    el("address", {}, `${SHOP.phone}, ${SHOP.email}`, el("br"), SHOP.address),
    el("small", {}, "Demonstration store: prices are indicative and contact details are samples.")));
  contours(canvas);
}

export function renderLayout() {
  renderHeader($("[data-header]"));
  renderFooter($("[data-footer]"));
}
