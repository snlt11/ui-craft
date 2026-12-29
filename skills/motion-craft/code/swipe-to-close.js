// Swipe a bottom sheet down to close it. `handle` is the part you drag (CSS: touch-action: none).
// onChange(open) is called when the state changes. Returns setOpen(open).
export function swipeToClose(sheet, handle, onChange) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let open = true, finger = null, startX = 0, startY = 0, base = 0, y = 0, dragging = false, marks = [];

  // Where the sheet really is at this moment, also in the middle of a movement.
  const now = () => new DOMMatrix(getComputedStyle(sheet).transform).m42;

  function setOpen(next) {
    const ms = calm.matches ? 0 : next ? 280 : 220;
    sheet.style.transition = `transform ${ms}ms cubic-bezier(0.22, 1, 0.36, 1)`;
    sheet.style.transform = next ? 'translateY(0)' : 'translateY(100%)';
    if (next !== open) { open = next; onChange(open); }
  }

  handle.addEventListener('pointerdown', (e) => {
    if (finger !== null || e.button !== 0) return;
    finger = e.pointerId; startX = e.clientX; startY = e.clientY; dragging = false;
    marks = [[e.timeStamp, e.clientY]];
    handle.setPointerCapture(finger);
  });

  handle.addEventListener('pointermove', (e) => {
    if (e.pointerId !== finger) return;
    marks.push([e.timeStamp, e.clientY]);
    marks = marks.filter(([t]) => e.timeStamp - t < 80);
    if (!dragging) {
      const dx = Math.abs(e.clientX - startX), dy = Math.abs(e.clientY - startY);
      if (Math.max(dx, dy) < 10) return;
      if (dx > dy) { finger = null; return; } // sideways: not for us
      base = now() - startY - Math.sign(e.clientY - startY) * 10; // from where it is now, only the 10 px wait is lost
      sheet.style.transition = 'none';
      dragging = true;
    }
    y = base + e.clientY;
    sheet.style.transform = `translateY(${y < 0 ? y * 0.2 : y}px)`;
  });

  function end(e) {
    if (e.pointerId !== finger) return;
    finger = null;
    if (!dragging) return;
    const [t, from] = marks[0], time = e.timeStamp - t;
    const speed = marks.length > 1 && time < 160 ? (marks.at(-1)[1] - from) / Math.max(time, 8) : 0; // px per ms
    const cancelled = e.type === 'pointercancel';
    if (cancelled) return setOpen(open);
    setOpen(speed < -0.2 || !(speed > 0.4 || y > sheet.offsetHeight * 0.4));
  }
  handle.addEventListener('pointerup', end);
  handle.addEventListener('pointercancel', end);
  return setOpen;
}
