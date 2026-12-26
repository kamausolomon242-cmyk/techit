/** Logo tap sound. Browsers only allow audio after the visitor's first click or key press. */
import { storage } from "../lib/storage.js";

const audio = new Audio("assets/audio/tap.mp3");
audio.preload = "auto";
let muted = storage.get("techit.muted", false);

export const sound = {
  get muted() { return muted; },
  toggle() { muted = !muted; storage.set("techit.muted", muted); if (!muted) this.play(); },
  play() {
    if (muted) return;
    audio.currentTime = 0;
    audio.play().catch(() => { /* blocked until first interaction */ });
  },
};

export function attachLogoSound(logo) {
  const tap = () => {
    sound.play();
    logo.classList.remove("is-tapped");
    void logo.offsetWidth; // restart the dot animation
    logo.classList.add("is-tapped");
  };
  logo.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && tap());
  logo.addEventListener("pointerdown", (e) => e.pointerType !== "mouse" && tap());
  logo.addEventListener("focus", () => logo.matches(":focus-visible") && tap());
}
