/** Add a category or product here; pages update themselves. */
export const CATEGORIES = [
  { id: "laptops", label: "Laptops" },
  { id: "smartphones", label: "Smartphones" },
  { id: "earpieces", label: "Earpieces" },
];

// price: null shows "Price on request". from: true shows "From KSh …".
const item = (id, category, name, price, description, extra = {}) =>
  ({ id, category, name, price, description, image: `assets/img/${id}.webp`, ...extra });
const from = { from: true }, star = { from: true, featured: true };

export const PRODUCTS = [
  item("hp-15", "laptops", "HP 15 Notebook", 59500, "Everyday 15.6-inch Windows laptop with a full-size keyboard and number pad. Price depends on configuration.", star),
  item("lenovo-yoga", "laptops", "Lenovo Yoga 9i 2-in-1", null, "Thin and light convertible laptop with a 360-degree hinge."),
  item("dell-14s", "laptops", "Dell 14S thin and light", null, "Minimalist silver notebook in a slim clamshell design."),
  item("lg-gram", "laptops", "LG gram", null, "Ultra-lightweight magnesium-alloy laptop for productivity."),
  item("pixel-11-pro", "smartphones", "Google Pixel 11 Pro", 115999, "6.3-inch 120Hz LTPO OLED, Tensor G6, 50MP + 48MP + 48MP rear cameras, 42MP selfie, 4,850mAh battery, IP68.", star),
  item("iphone-17", "smartphones", "Apple iPhone 17", 110999, "6.3-inch 120Hz OLED, A19 chip, dual 48MP rear cameras, 18MP front camera, Ceramic Shield 2, IP68.", star),
  item("vivo-x-fold6", "smartphones", "vivo X Fold6", 185000, "Foldable 5G flagship with ZEISS camera optics, a large multitasking screen and a high-capacity battery.", star),
  item("freepods-4", "earpieces", "oraimo FreePods 4", 4700, "True wireless noise-cancelling earbuds with a round slide case and Type-C charging.", star),
  item("spacebuds", "earpieces", "oraimo SpaceBuds Lite 2", 2799, "Compact true wireless earbuds with a lanyard charging case.", star),
  item("opensnap", "earpieces", "oraimo OpenSnap", 1500, "Clip-on open-ear earbuds that are comfortable and let you hear your surroundings.", from),
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
