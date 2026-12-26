/**
 * DEMO accounts, kept in this browser only. A real shop must check passwords
 * on a server. Replace this module with API calls; no page needs to change.
 */
import { storage } from "../lib/storage.js";

const USERS = "techit.users";
const SESSION = "techit.session";

const toHex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function hash(password, salt) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return toHex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100000 }, key, 256));
}

export const auth = {
  current: () => storage.get(SESSION, null),
  async register({ username, email, password }) {
    const users = storage.get(USERS, []);
    const mail = email.trim().toLowerCase();
    if (users.some((u) => u.email === mail)) throw new Error("That email already has an account. Log in instead.");
    const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
    users.push({ username: username.trim(), email: mail, salt, hash: await hash(password, salt) });
    storage.set(USERS, users);
    storage.set(SESSION, { username: username.trim(), email: mail });
  },
  async login({ email, password }) {
    const user = storage.get(USERS, []).find((u) => u.email === email.trim().toLowerCase());
    if (!user || user.hash !== (await hash(password, user.salt))) throw new Error("Email or password is wrong.");
    storage.set(SESSION, { username: user.username, email: user.email });
  },
  logout: () => storage.set(SESSION, null),
};
