import "../app.js";
import { $, $$ } from "../lib/dom.js";
import { rules } from "../lib/validation.js";
import { auth } from "../store/auth-store.js";
import { field, validateForm } from "../ui/form.js";
import { pillGroup } from "../ui/pill.js";

const email = { name: "email", label: "Email address", type: "email", autocomplete: "email", rules: [rules.required, rules.email] };
const FORMS = {
  register: [
    { name: "username", label: "Username", autocomplete: "username", rules: [rules.required, rules.username] },
    email,
    { name: "password", label: "Password", type: "password", autocomplete: "new-password", hint: "At least 8 characters, with a letter and a number.", rules: [rules.required, rules.password] },
    { name: "confirm", label: "Repeat password", type: "password", autocomplete: "new-password", rules: [rules.required, rules.matches("password")] },
  ],
  login: [email, { name: "password", label: "Password", type: "password", autocomplete: "current-password", rules: [rules.required] }],
};

const status = $("#auth-status");

for (const [kind, fields] of Object.entries(FORMS)) {
  const form = $(`#${kind}-form`);
  form.prepend(...fields.map((f) => field(f, kind)));
  validateForm(form, Object.fromEntries(fields.map((f) => [f.name, f.rules])), async (values) => {
    try {
      await auth[kind](values);
      location.reload();
    } catch (error) {
      status.textContent = error.message;
    }
  });
}

const tabs = $("#auth-tabs");
const pill = pillGroup(tabs);
function choose(kind) {
  $$("button", tabs).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.form === kind)));
  Object.keys(FORMS).forEach((k) => { $(`#${k}-panel`).hidden = k !== kind; });
  status.textContent = "";
  pill.sync();
}
tabs.addEventListener("click", (e) => e.target.closest("button") && choose(e.target.closest("button").dataset.form));
choose("register");

const user = auth.current();
$("#signed-in").hidden = !user;
$("#signed-out").hidden = Boolean(user);
if (user) $("#welcome").textContent = `You're logged in, ${user.username}`;
$("#logout").addEventListener("click", () => { auth.logout(); location.reload(); });
