/** Cart state only. No DOM here: views subscribe to changes. */
import { storage } from "../lib/storage.js";
import { findProduct } from "../data/products.js";

const KEY = "techit.cart";
const listeners = new Set();
let lines = storage.get(KEY, {}); // { productId: quantity }

const commit = () => {
  storage.set(KEY, lines);
  listeners.forEach((fn) => fn());
};

export const cart = {
  add(id) { this.setQuantity(id, (lines[id] ?? 0) + 1); },
  setQuantity(id, quantity) {
    if (quantity < 1) delete lines[id];
    else lines[id] = Math.min(quantity, 99);
    commit();
  },
  remove(id) { this.setQuantity(id, 0); },
  clear() { lines = {}; commit(); },
  items() {
    return Object.entries(lines)
      .map(([id, quantity]) => ({ product: findProduct(id), quantity }))
      .filter((line) => line.product);
  },
  count() { return this.items().reduce((sum, l) => sum + l.quantity, 0); },
  total() { return this.items().reduce((sum, l) => sum + l.product.price * l.quantity, 0); },
  subscribe(fn) { listeners.add(fn); fn(); },
};

// Keep other tabs and the back button in step.
const reload = () => { lines = storage.get(KEY, lines); listeners.forEach((fn) => fn()); };
window.addEventListener("storage", reload);
window.addEventListener("pageshow", (e) => e.persisted && reload());
