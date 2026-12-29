# Movement (only as an answer to a tap, click or drag)

How to build it (times, swipes, hold to delete, "it stutters"): skill `motion-craft`.
- **For all movement:** a soft stop, no bounce, one change at a time, none with "reduce motion" on. 200 to 400 ms on the web, under 300 ms in
  a mobile app, 100 to 150 ms for a press. Judge it in a release build on a slow Android phone, not in the simulator.
- **Nothing appears from size zero:** it starts at about 95% and fades in.
- **The more often I do it, the less it moves.** 100 times a day (changing the page in the bottom bar, the keyboard, adding at the till): no
  movement, only the small marker may slide, never the whole page. Sometimes (a sheet, a menu): short. Rarely (first sale, done): may be nice.
- **Things turn and grow around their own middle or the point I touch:** a refresh icon, an arrow that opens a menu, a zoomed photo. Nothing
  wobbles or drifts sideways.
- **The selected background slides** from the old choice to the new one (tabs, days, page numbers, 7d / 30d, side menu), it does not
  jump. The words stay where they are and can be read at every moment: the letters change colour exactly at the edge of the moving
  background, not by a fade of their own. On the web: a second, coloured copy of the row on top, cut with `clip-path` (hidden from screen
  readers and keyboard). The same for words on a progress bar. Too much work for the project's own tabs? Then change the colour at once.
- **What belongs together moves together:** after a new range, the chart line, its number and its percent change at the
  same time. The old chart turns into the new one, it does not vanish first.
  A headline and its status never say two things ("0 issues found" beside "Needs attention").
- **A row that gets a new place in a ranking slides there** (about 0.3 s) while its number changes: the best sellers after a sale.
- **A dragged control follows the finger at once,** and its number counts along while dragging.
- **The counter answers:** after "Add to cart" the number on the cart gets bigger for a moment, once, while it changes. No extra message.
- **The answer stands where I am looking,** which is the thing I just pressed, not only a small number in a far corner: the product tile itself shows
  "2" at once, the button becomes minus, 2, plus. The same when something goes to another place (a held sale, an archived row): say where it is now
  and light that place up once. Something may fly there only on a customer's website, for a rare action, under 400 ms; the number is
  already right before it lands, and a second tap counts too.
- **A finished action shows it in its own place:** the plus becomes a tick, the full progress bar gets a tick.
- **Moving between screens:** one shared item (photo, avatar, title) travels to its new place, the rest only fades.
- **A "done" screen shows the thing that was made** (the receipt, the invoice), not only a tick and a sentence, with the next one or
  two actions under it ("New sale", "Print"). A receipt may slide out of a thin slot like from a printer, in under half a second;
  the buttons work from the first moment, nobody waits for the paper.
- **A small group opens out of itself** (faces grow into the list of people) and closes back into the same place.
- **Show effects stay out of work apps** (one exception, the coupon at a customer's checkout: `pages.md`)**:** no moving camera, eyes, confetti or things that move by themselves. At a till
  the result is there at once, the movement never makes anybody wait.
- **A short vibration in a mobile app only for one clear event** (a barcode scanned, a sale finished), together with something I can see: many
  people turn vibration off. It may need a new package: ask first.
