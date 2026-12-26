/**
 * Open/Closed: add a payment method by adding an object to this list.
 * checkout.js never needs to change.
 */
import { rules } from "../lib/validation.js";

export const PAYMENT_METHODS = [
  {
    id: "mpesa",
    label: "M-Pesa",
    description: "Pay from your Safaricom line. A live shop would send a prompt to this phone.",
    fields: [{ name: "phone", label: "M-Pesa phone number", type: "tel", autocomplete: "tel", hint: "For example 0712 345 678", rules: [rules.required, rules.kenyanPhone] }],
    confirm: ({ phone }, total) => `Demo only: a live shop would now send a ${total} M-Pesa prompt to ${phone}. No money has moved.`,
  },
  {
    id: "card",
    label: "Card",
    description: "Visa or Mastercard. Card details are entered on the payment provider's secure page, never on this site.",
    fields: [],
    confirm: (_, total) => `Demo only: a live shop would now open the card provider's page for ${total}.`,
  },
  {
    id: "cash",
    label: "Cash on delivery",
    description: "Pay when your order arrives.",
    fields: [{ name: "town", label: "Delivery town or estate", type: "text", autocomplete: "address-level2", rules: [rules.required] }],
    confirm: ({ town }, total) => `Demo only: order noted for ${town}. ${total} would be due on delivery.`,
  },
];
