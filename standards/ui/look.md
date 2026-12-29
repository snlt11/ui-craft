# Look: colours, boxes, shadows, icons, photos

## Colours and status

- **Colour has a job.** The brand colour means "important" or "tap here". Red and green only carry a meaning
  (money out / in, error / success). Never a different colour per card, icon or menu group
  (one exception: the side menu on a computer, `sidemenu.md`).
- **Every project has its own colours and its own font.** Never carry them over from another project of mine, also not when I liked them there. A project
  without a brand gets one calm accent that fits its subject; tell me which one you chose. "Calm, one accent" is my taste, blue is not a must.
- **How to find a project's colour:** look at its real world (water, coffee, medicine, a school uniform) and take **one** colour family from light to dark. Each step
  gets one job: very light = a tinted place, bright = dots and thin bars, strong = buttons and links, darkest = pressed. The strong one needs a contrast
  of at least 4.5 with white (calculate it: sea blue `#137ce1` has only 4.2, `#034db8` has 7.6). Red and green stay free for their meaning. Never the family as a gradient.
- **Number cards are white,** with icons in the brand colour. At most the one most important number is
  in the brand colour; the others are black.
  In a group of equal cards at most one has a soft tint: the one that needs me now ("Overdue invoices"). Nothing overdue: it is white like the others.
- **Greys have jobs too (light theme):** page white, side menu nearly white (`#fafafa`), chosen row `#f0f0f2`, very thin pale lines. Text in three
  strengths: what I read (nearly black), second (`#52525b`), labels and dates (`#71717a`). Never paler for words: `#aaa` can't be read. Use the
  project's own nearest greys. Areas are parted by a line or a soft tint, not by shadows.
- **A coloured word uses the dark shade of its colour** (done `#2b7e60`, not bright green; contrast at least 4.5), bright shades are for dots and
  thin bars. A tinted place is very light with the word in the same colour: today `#e7eeff` with a blue word.
- **A status is a coloured tag with its own icon:** `status.md` has the colours, signs and code. Other small labels (a category, a count) stay plain text or grey.
- **Rare actions are quiet:** "Log out" is red words on white, never a filled red button. An action used all day stays easy to see.

## Boxes, shadows, text, icons, photos

- **Corners follow the size:** about three steps in one app, small for fields and small boxes (8), middle for cards on a computer (16), large for big cards on a phone, sheets and panels (28). Fully
  round is only for the main button, icon buttons, status tags and faces. When everything is round, nothing stands out.
- **A box close inside another box** (gap up to 24px): same gap on all sides, outer corner radius = inner radius + gap.
- **Never a border inside a border,** and none on small items (badges, avatars, minor buttons): use spacing or a light fill, borders
  for panels and inputs.
- **Free space has a reason:** it parts groups or gives the main thing room. A card that was stretched to its neighbour's height and has a hole in the middle gets
  more rows, or another neighbour.
- **Shadows only on things that float** (menus, dialogs, a dragged card): 2 or 3 soft layers (1px, 4px, 16px), never one strong one.
- **Own icons for the main areas ("duotone"):** a simple shape of the real thing (receipt, box, till), filled, in two shades of **one** colour, a light one for the body and a strong one for the
  detail, no outline, all on the same 32 grid with the same weight. In the project's accent family; a different colour per icon only when I ask. Small icons in menus and buttons stay lines.
- **A cut-out picture has a shadow in its own shape:** `filter: drop-shadow(0 10px 8px rgb(0 0 0 / .18))`, never `box-shadow`, which draws a box around a bottle or a map pin. Needs a
  picture with a transparent background (PNG, WebP, SVG): a photo with a white background gets a box anyway. In a long product list the shadow belongs into the picture file, the
  filter is slow on many pictures. Picked up to drag: the shadow gets larger and softer, put down: small again. Mobile app: look at it on iPhone and Android.
- **One icon set per app,** same size and line thickness: 20 in 44-wide touch buttons. The most used row action (delete in a cart) is a
  button, not in a "..." menu.
- **A small card may show its data in its own shape** (a receipt for spending) when that is faster to read. Work screens keep tables.
- **A photo is a real photo:** the customer's own or one with a free licence (note the source), never a drawn or gradient landscape.
  Without one, the project's empty state. In a group the subject has the same size and height in every picture: products centred with the
  same margin, logos equally heavy, eyes on one line.
- **About 3 text sizes per card or panel.** Importance comes from weight, not one more size. Near sizes (26, 30, 34) look like a mistake.
  **One strong thing per block:** bold is for its title or its number, the rest is normal weight. If everything is bold, nothing is.
- **Nothing covers text or numbers.** A number stays with its unit ("33,600 USD") and never breaks inside: make it smaller first. An icon
  gives way before a word beside it is cut. A heading or short text never leaves one word alone on the last line. A long
  email or code breaks inside its box and never pushes a button off the screen.
