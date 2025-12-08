export function updateTomatoFill(percentage) {
  // percentage is 1.0 (full) -> 0.0 (empty)
  // the rect element we animate is now <rect id="tomato-fill"> inside the page's inline SVG
  const rect = document.getElementById("tomato-fill");
  if (!rect) return;

  // clamp percentage to [0,1]
  const pct = Math.max(0, Math.min(1, Number(percentage) || 0));

  const TOTAL_HEIGHT = 64;
  const newHeight = TOTAL_HEIGHT * pct; // 1.0 = full, 0.0 = empty
  const newY = TOTAL_HEIGHT - newHeight; // so it drains top → bottom

  // set attributes (rounded to avoid tiny fractional values)
  rect.setAttribute("y", String(newY.toFixed(3)));
  rect.setAttribute("height", String(newHeight.toFixed(3)));
}

