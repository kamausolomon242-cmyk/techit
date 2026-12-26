/** Drifting contour lines (marching squares over a smooth moving field). */
export function contours(canvas, { cell = 14, levels = [-1.6, -.9, -.3, .3, .9, 1.6] } = {}) {
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width, height, visible = false, last = 0;

  const field = (x, y, t) =>
    Math.sin(x / 130 + t) + Math.cos(y / 100 - t * .8) + Math.sin((x + y) / 170 + t * .6) + Math.cos(Math.hypot(x - width / 2, y) / 120 - t);

  // Which pairs of cell edges to join for each of the 16 corner cases.
  const CASES = [[], [3, 2], [2, 1], [3, 1], [0, 1], [0, 3, 2, 1], [0, 2], [0, 3], [0, 3], [0, 2], [0, 1, 3, 2], [0, 1], [3, 1], [2, 1], [3, 2], []];

  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(255,255,255,.22)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    const cols = Math.ceil(width / cell) + 1;
    let above = Array.from({ length: cols }, (_, i) => field(i * cell, 0, t));
    for (let y = 0; y < height; y += cell) {
      const below = above.map((_, i) => field(i * cell, y + cell, t));
      for (let i = 0; i < cols - 1; i++) {
        const [a, b, c, d] = [above[i], above[i + 1], below[i + 1], below[i]];
        for (const level of levels) {
          const index = (a > level) * 8 + (b > level) * 4 + (c > level) * 2 + (d > level);
          if (index === 0 || index === 15) continue;
          const x = i * cell;
          const mix = (p, q) => ((level - p) / (q - p)) * cell;
          const edge = [() => [x + mix(a, b), y], () => [x + cell, y + mix(b, c)], () => [x + mix(d, c), y + cell], () => [x, y + mix(a, d)]];
          const pairs = CASES[index];
          for (let k = 0; k < pairs.length; k += 2) {
            ctx.moveTo(...edge[pairs[k]]());
            ctx.lineTo(...edge[pairs[k + 1]]());
          }
        }
      }
      above = below;
    }
    ctx.stroke();
  }

  function frame(now) {
    if (!visible || !canvas.isConnected) return;
    if (now - last > 40) { last = now; draw(now / 4000); }
    requestAnimationFrame(frame);
  }

  new ResizeObserver(() => {
    ({ clientWidth: width, clientHeight: height } = canvas);
    canvas.width = width;
    canvas.height = height;
    draw(performance.now() / 4000);
  }).observe(canvas);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !still) requestAnimationFrame(frame);
  }).observe(canvas);
}
