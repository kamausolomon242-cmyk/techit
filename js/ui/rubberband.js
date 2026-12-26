/** Rubberband past the edge: drag beyond either end and the row stretches, then springs back. */
export function rubberband(track) {
  let lastX, startX, pulled = 0, dragging = false, moved = false;
  const resist = (d) => Math.sign(d) * (1 - 1 / (Math.abs(d) * .55 / track.clientWidth + 1)) * track.clientWidth;

  const start = (x) => { dragging = true; moved = false; pulled = 0; lastX = startX = x; track.style.transition = "none"; };

  const move = (x, scrollByHand, event) => {
    if (!dragging) return;
    const dx = x - lastX;
    lastX = x;
    if (Math.abs(x - startX) > 5) moved = true;
    const max = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 0 && (dx > 0 || pulled > 0);
    const atEnd = track.scrollLeft >= max - 1 && (dx < 0 || pulled < 0);
    if (atStart || atEnd) {
      pulled += dx;
      if (event.cancelable) event.preventDefault();
      track.style.transform = `translateX(${resist(pulled)}px)`;
    } else if (scrollByHand) {
      track.scrollLeft -= dx;
    }
  };

  const end = () => {
    dragging = false;
    track.classList.remove("is-dragging");
    track.style.transition = "transform .5s var(--ease-glide)";
    track.style.transform = "";
  };

  track.addEventListener("touchstart", (e) => start(e.touches[0].clientX), { passive: true });
  track.addEventListener("touchmove", (e) => move(e.touches[0].clientX, false, e), { passive: false });
  track.addEventListener("touchend", end);
  track.addEventListener("touchcancel", end);

  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    start(e.clientX);
  });
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !dragging) return;
    if (Math.abs(e.clientX - startX) > 5) track.classList.add("is-dragging");
    move(e.clientX, true, e);
  });
  window.addEventListener("pointerup", (e) => e.pointerType === "mouse" && dragging && end());
  // A drag must not count as a click on a card.
  track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
}
