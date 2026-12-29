// Hold a button to do something that can't be taken back. `fill` is a bar inside the button (CSS: transform-origin: left; transform: scaleX(0)).
// Always give a second way with a normal question: a screen reader can't hold a button.
export function holdToConfirm(button, fill, run, ms = 800) {
  let timer = null, bar = null;

  function stop() {
    clearTimeout(timer); timer = null;
    bar?.cancel(); bar = null; // back to empty at once
  }
  function start() {
    if (timer || button.disabled) return;
    // Even speed: the bar shows the real time. It stays with "reduce motion", because it is information.
    bar = fill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: ms, easing: 'linear', fill: 'forwards' });
    timer = setTimeout(() => { stop(); run(); }, ms); // the timer decides, not the bar
  }

  button.addEventListener('pointerdown', (e) => { if (e.button === 0) start(); });
  button.addEventListener('pointerup', stop);
  button.addEventListener('pointercancel', stop);
  button.addEventListener('pointermove', (e) => { // a touch keeps its button, so check the place
    const b = button.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) stop();
  });
  button.addEventListener('pointerleave', stop);
  button.addEventListener('contextmenu', (e) => e.preventDefault());
  button.addEventListener('keydown', (e) => { if (!e.repeat && (e.key === ' ' || e.key === 'Enter')) start(); });
  button.addEventListener('keyup', stop);
  button.addEventListener('blur', stop);
}
