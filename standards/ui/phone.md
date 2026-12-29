# Phone, tablet and mobile app

## Layout

- **Bottom bar: at most 5 items,** one-word labels on one line, also at 320 and 402 wide. The rest goes into "More". A small number
  shows waiting work.
- **In the bottom bar each icon stands exactly over the middle of its word,** all items equally wide, and every item keeps its word, not only the open one.
- **Search may live in the bottom bar,** as its own round button at the end. Opened, the field takes the bar's width in thumb reach, the entries fold into one icon that brings them
  back, and the results stand above the keyboard. Good for a product list; at a till the search field stays open all the time.
- **One side margin for the whole page** (16 to 20), the same for title, cards and lists. A heading stands closer to its own cards than to the block
  above, with the same two gaps in every section. Gaps that are nearly equal (18 and 19, 24 and 28) are a mistake: make them one.
- **The bar and the page use the same name** (not "Home" in the bar and "Dashboard" as the title).
- **Filters and small choices share a line** with the title or the search box, never an almost empty row.
- **A state change keeps the look.** Offline, loading or read-only is the same screen with a sign, not a new design.
- **Messages appear at the top, below the clock.** Only one with a button, such as Undo, stands at the bottom.
- **Every page that is not in the bottom bar has a way back** (arrow before the title), also the first page of a section, password
  questions and full-screen pages without the usual header.
- **A list table shows every value without sideways scrolling:** stack each row (name first, then "label: value" lines, actions last).
  A status, price or action that is off screen is missed. Wide report tables may scroll.
- **A part that is fixed at the bottom** (question, buttons, text field) takes at most three quarters of the screen and scrolls inside itself; the field and its Send
  button always stay visible. Try it with text at 200% and a long message: heights in `rem`, example words in a field short ("Message").

## Behaviour and technique

- **A till reacts at once.** No spinner after a tap or a scan: show the calculated result and let the server confirm it. A code counts once
  until it has left the camera's view, and what was scanned stays visible with minus, plus and delete.
- **A website on a phone:** text in fields is at least 16px, or the iPhone zooms the page (never turn zoom off). Hover colours only for a real
  mouse (`hover: hover`), or a button stays coloured after a tap. Each field opens its own keyboard (numbers for amounts, email for email).
  The page is as high as the visible screen (`100dvh`), and nothing important stands under the notch or the home line.
- **React Native on Android: never change `boxShadow` on a `TextInput` itself** (focus ring): Android drops the padding and cuts the text
  off. Use `outline*`, or put the ring on a box around it. Tap every kind of field on Android before saying done.
- **A native app is checked in a simulator too,** not only in its browser preview: cut-off letters in tall scripts, a number pad without "Done", a
  keyboard left open under a sheet, collapsed fields, an empty second page in the print window. After changing a shared sheet or
  menu, open one on every platform, browser included.
