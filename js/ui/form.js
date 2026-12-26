import { el, swapIcon } from "../lib/dom.js";

/** Build an accessible labelled field with its own error message. */
export function field({ name, label, type = "text", autocomplete, hint }, idPrefix) {
  const id = `${idPrefix}-${name}`;
  const described = [hint && `${id}-hint`, `${id}-error`].filter(Boolean).join(" ");
  const props = { id, name, autocomplete, "aria-describedby": described };
  const input = type === "textarea" ? el("textarea", { ...props, rows: 5 }) : el("input", { ...props, type });

  let control = input;
  if (type === "password") {
    const toggle = el("button", { type: "button", class: "icon-btn", "aria-label": "Show password", "aria-pressed": "false" }, swapIcon("eye", "eyeOff"));
    toggle.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      toggle.setAttribute("aria-pressed", String(show));
      toggle.firstChild.classList.toggle("is-on", show);
    });
    control = el("div", { class: "password" }, input, toggle);
  }

  return el("div", { class: "field" },
    el("label", { for: id }, label),
    control,
    hint && el("p", { class: "field__hint", id: `${id}-hint` }, hint),
    el("p", { class: "field__error", id: `${id}-error` }));
}

/**
 * Attach validation to any form. The form knows nothing about what happens next:
 * the caller passes `onValid`.
 */
export function validateForm(form, schema, onValid) {
  form.noValidate = true;

  const check = (name) => {
    const input = form.elements[name];
    const error = schema[name].map((rule) => rule(input.value, form)).find(Boolean) ?? "";
    input.setAttribute("aria-invalid", String(Boolean(error)));
    form.querySelector(`#${input.id}-error`).textContent = error;
    return !error;
  };

  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") check(e.target.name);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const invalid = Object.keys(schema).filter((name) => !check(name));
    if (invalid.length) return form.elements[invalid[0]].focus();
    onValid(Object.fromEntries(new FormData(form)));
  });
}
