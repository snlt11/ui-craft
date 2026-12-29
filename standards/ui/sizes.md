# Sizes, gaps and edges: what makes a page consistent

- **Measure the gaps:** equal things get equal gaps, and a group has more space around it than inside it. Use one short list of gaps for the whole
  app, the project's own, or: 4 to 6 between lines that belong together, 8 between icon and word, 16 between groups, 20 from every edge of a block.
- **Blocks side by side start and end on the same lines,** also when one has less in it, and their heading lines are equally high. On a full dashboard
  thin lines part the blocks, not separate cards with gaps, and the text in all of them starts at the same distance from the line.
- **Few heights (computer only):** one for menu entries and main buttons (28 to 36), one step smaller for a control inside a block, one for all
  table rows (about 40). Things meant for a finger stay 44.
- **A state changes only what it is about:** the title and everything above stay where they are (never centre a page vertically when its content can grow). A button that turns into a field keeps
  the place of its first letter. A focus or error frame lies inside the box, so it does not get wider; an error colours the field and its message.
- **A gap is wrong and nobody knows why? Usual causes:** an empty wrapper that still counts in the row's `gap`, a `min-height` kept for a message that is not there, the inner spacing of two parents
  added up, a browser's own spacing inside a field (2px).
- **Same edges:** stacked controls share the left and right edge (a label goes inside or above the box). List text starts under its
  heading (a table may use one fixed cell inset), and right-hand values end on the same line in every row.
- **Same height, corner radius (one variable), border and inner spacing** in one group: an icon has as much space to its edge as the text.
- **Optical alignment, the one exception to measuring:** an uneven shape (play triangle, arrow, send icon) alone in a button is moved 1 or
  2px until it looks centred, the same everywhere. Buttons, rows, edges and even icons (plus, X) stay measured.
- **A label sits closer to its own field** than to the one above: 8px under it, 32px between fields.
- **Text buttons have about twice as much space at the sides** as at the top and bottom (24 / 12). Icon-only buttons are square; a
  project's own button component keeps its size.
- **Every page has the same width and left edge** (shared page container). A short form limits its fields, not the page.
- **Header line:** title and its controls share one line, and its height never depends on the data. A long name is cut off. Only when
  the title would shrink to a few letters do the controls go to a second line. Try the shortest and the longest name.

## One set of sizes per kind of control (the project's own; without one, these for a computer)

| Kind | High | Inner sides | Icon, gap | Corner |
|---|---|---|---|---|
| Button, tabs, search field, icon button in one row | 36 | 12 (tabs 10) | 16, 6 (alone 18) | 8 |
| Entry in the side menu | 40, 2 between | 10 | 20, 10 | 12 |
| Card | as needed | 20 | | 16, page edge 16, 8 between cards |
| Count badge | 18 | 7 | | round |
| Face, logo | 32 to 36 | | | round, logo 10 |

- **The numbers belong to the kind, not to the page:** "Add product" has the same height, sides, icon and gap on every page. A new number needs a reason.
- **Each role of text has one size with its line height:** page title 24/32, big number 28/34, label and second line 13/18, group name 11/14 (from 12 up in a shop used by many people).
  Every "Sales today" label in the app is the same pair.
- **On a phone** things for a finger stay 44 and more, text 16 to 17; the idea stays the same: one row, one height.
