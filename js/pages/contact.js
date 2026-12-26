import "../app.js";
import { $ } from "../lib/dom.js";
import { rules } from "../lib/validation.js";
import { field, validateForm } from "../ui/form.js";

const form = $("#contact-form");
const fields = [
  { name: "name", label: "Your name", autocomplete: "name", rules: [rules.required] },
  { name: "email", label: "Email address", type: "email", autocomplete: "email", rules: [rules.required, rules.email] },
  { name: "phone", label: "Phone number", type: "tel", autocomplete: "tel", rules: [rules.required, rules.kenyanPhone] },
  { name: "message", label: "Message", type: "textarea", rules: [rules.required, rules.message] },
];
form.prepend(...fields.map((f) => field(f, "contact")));

validateForm(form, Object.fromEntries(fields.map((f) => [f.name, f.rules])), ({ name }) => {
  form.reset();
  $("#contact-status").textContent = `Thanks ${name}, your form passed every check. This demo has no server yet, so nothing was sent.`;
});
