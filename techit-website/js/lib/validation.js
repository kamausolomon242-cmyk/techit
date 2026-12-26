/** Each rule returns an error message, or "" when the value is fine. */
export const rules = {
  required: (v) => (v.trim() ? "" : "Fill in this field."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter an email like name@example.com."),
  username: (v) => (/^[A-Za-z0-9_]{3,20}$/.test(v.trim()) ? "" : "Use 3 to 20 letters, numbers or underscores."),
  password: (v) => (/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(v) ? "" : "Use at least 8 characters, with a letter and a number."),
  kenyanPhone: (v) => (/^(?:\+?254|0)[17]\d{8}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Enter a Kenyan number like 0712 345 678."),
  message: (v) => (v.trim().length >= 10 ? "" : "Write at least 10 characters."),
  matches: (otherName) => (v, form) => (v === form.elements[otherName].value ? "" : "The passwords do not match."),
};
