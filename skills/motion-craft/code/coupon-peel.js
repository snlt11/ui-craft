// Peels the old total off like a sticker; the new one already lies under it. ONLY for a coupon at a customer's checkout (user's choice, 2026-12-29).
// box: the total's row (its parent needs position: relative, no overflow: hidden). update(): writes the new total into box, it runs at once.
export function peelTo(box, update, ms = 600) {
  box.peelStop?.(); // a second code while it still peels: finish the first at once
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return update();
  const W = box.offsetWidth, tilt = 0.36, cos = Math.cos(2 * tilt), sin = Math.sin(2 * tilt);
  const old = box.cloneNode(true);
  update(); // the real number is right from the first moment, also for screen readers
  const H = box.offsetHeight, slant = H * Math.tan(tilt);
  // The layer reaches one width to the left and down, but never past the page: so no scrollbar appears.
  const room = document.documentElement.scrollHeight - box.getBoundingClientRect().top - scrollY, tall = Math.max(H, Math.min(H + W * sin, room));
  const layer = document.createElement('div'), back = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true'); layer.inert = true;
  layer.style.cssText = `position:absolute;left:${box.offsetLeft - W}px;top:${box.offsetTop}px;width:${2 * W}px;height:${tall}px;overflow:hidden;pointer-events:none;z-index:1`;
  old.removeAttribute('id'); old.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
  old.style.cssText += `;position:absolute;left:${W}px;top:0;margin:0;width:${W}px;height:${H}px`;
  const shade = document.createElement('div');
  shade.style.cssText = `position:absolute;left:${W}px;top:0;width:${W}px;height:${H}px;filter:drop-shadow(0 6px 8px rgb(0 0 0 / .16))`;
  back.style.cssText = `position:absolute;inset:0;transform-origin:0 0;border-radius:${getComputedStyle(box).borderRadius}`;
  shade.append(back); layer.append(old, shade); box.after(layer);

  let frame, begin;
  const stop = () => { cancelAnimationFrame(frame); layer.remove(); box.peelStop = null; };
  box.peelStop = stop;
  (function draw(now) {
    begin ??= now ?? performance.now();
    const t = Math.min(1, ((now ?? begin) - begin) / ms), p = t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
    const x = W - p * (W + slant * 2.2); // where the fold meets the top edge
    old.style.clipPath = `polygon(-1px -1px, ${x}px -1px, ${x + slant}px ${H + 1}px, -1px ${H + 1}px)`;
    // The back is the same sheet, only the part right of the fold, mirrored over the fold line.
    back.style.clipPath = `polygon(${x}px 0, ${W}px 0, ${W}px ${H}px, ${x + slant}px ${H}px)`;
    back.style.transform = `matrix(${-cos}, ${sin}, ${sin}, ${cos}, ${x * (1 + cos)}, ${-x * sin})`;
    back.style.background = `linear-gradient(100deg, #cfcfcb ${x}px, #fbfbf9 ${x + 14}px, #f1f1ee ${x + 90}px)`;
    shade.style.opacity = String(Math.min(1, (1 - p) * 5));
    if (t < 1) frame = requestAnimationFrame(draw); else stop();
  })();
}
