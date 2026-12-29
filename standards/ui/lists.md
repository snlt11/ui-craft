# Lists, tables, filters, scrolling

## The admin list page I like (sizes at 1440 wide; use them for a new admin app)

- **One calm page, one table:** side menu 247 on `#f5f5f5`, the open page in it as a white entry with a fine shadow and a coloured icon; top bar 72 with the path and search; content 20 from
  every edge. No cards, no numbers above the table, nothing else on the page.
- **Two lines above the table:** title with one plain sentence, period and export at its right; under it search, filters and the count at the right end ("2,184 events").
- **The table is one box** with a thin line around and corners of 14: heading row 35 on `#f9f9f9`, rows 48 with a thin line, text 14. Dark is what I look for (name, thing), grey what I
  only need sometimes (time, place). Colour only in the status column.
- **A name has a small face or logo in front,** 22 wide: person, supplier, bank, or a plain sign for "done by the system".
- **History ("audit log"): when, who, did what, on which thing with its amount, from where, result.** In plain words ("Approved the payment", not `review.approved`). For price changes,
  discounts, deleted sales, stock corrections. Nobody can change or delete a row in it.
- **Better than the example:** its menu words are too pale (3.7, group names 2.7): at least 4.5.

## Above the list

- **No number cards above a list.** On a list page the rows come first: counts go into the tabs ("All 142", "Past due 6"), one or two
  totals stand small on the same line. Number cards belong on a dashboard or report.
- **Filters of a table:** one line with title, search, one "Filters" button with the number of active ones, and export.
  Active filters stand as small grey chips under it, with "Clear" at the end; no filter on, no chip row. They work at
  once, without "Apply". Never a box of open dropdowns above the table: the rows must be seen first.
- **Filters I use again become a tab ("saved views"):** set a filter, "Save view", and "Low stock" stands beside "All" and "Drafts". One click instead of three. The active tab
  still shows its filter as a chip, so nobody wonders why rows are missing.
- **Each filter choice shows how many rows it gives ("faceted filter"):** "Ceramics 3", and the numbers change with the other filters. A choice with 0 is pale and can't be
  ticked, so I never land on an empty list. On a computer these may stand beside the table when a list is filtered all day.
- **The number of results shows the whole too:** "21 of 159 invoices", at the end of the filter line.
- **Search shows why a row was found:** the words I typed are marked in each row (light background, dark text), and the part that matched is the easiest to read. Found by something I can't see (a phone
  number, a barcode)? Then that part appears in the row.
- **Nothing found is not a dead end:** it repeats what I typed, says where it looked, and offers one next step: "No 'cofee' in 214 products", "Search all stores" or 'Add "cofee"'. "Still loading" and
  "No connection" are other sentences with other buttons, never the same "No results".
- **A control shows its present value:** "Nov 11 – 17", "Sort: Deadline", not only "Date" and "Sort".
- **Rows I tick change the heading line,** they don't add a new bar: "2 selected" stands where the title was, with the actions at its end. The list does not move.

## Rows

- **A row is never coloured because of its status:** four rows in orange, blue and green hide the names and amounts. The status tag says it, the row stays white. Row colour is only for "chosen", "under the mouse" and
  "just changed".
- **A long table may be grouped** by status or day: a light grey row with name and count, can fold. Then the rows don't repeat that value.
- **Many boxes of one kind side by side become one table with thin lines.** Their small facts (progress, "12/30") go into the heading line, and
  tabs repeated in every box become one "Info" menu.
- **A wide table keeps its name column in place ("frozen column")** while the rest scrolls sideways, with a fine shadow at its edge only while something is under it. Headings
  stay on top too. First ask if all the columns are needed.
- **Sizes and colours of a product open under its row ("expandable row"),** a little indented, in the same columns, with their own stock and price. The parts add up to the
  row's stock. The arrow opens it, the row itself still goes to the product page.
- **One number is changed in the list itself ("inline edit"):** a click on the price or stock turns it into a field with the text marked; Enter saves, Esc takes it back, Tab
  goes to the next one. The cell shows on hover that it can be changed. Then "Undo", and who changed what is kept. Stock often needs a reason: ask me for the rule.
- **An error about a list names the row:** the names in the message, the reason with the number on the row ("Only 1 left").
- **Hide a section that does not apply.** On an overview a long list shows its first rows, then "Show more".
- **Many tags in a row stay on one line:** the first 2 or 3, then `+N`, a real button that opens the rest.
- **The full row or card is clickable** when it opens something: an arrow shows it, the row gets a light background on hover (phone: while
  pressed), one real link or button in it serves the keyboard, and other buttons in the row still work.

## Scrolling

- **A list that goes on shows it:** the last row is cut or fades at the edge, never a clean end.
- **Scrollbars:** thin, quiet, without the system's arrows, still easy to grab. Content never moves when one appears (`scrollbar-gutter: stable`).
- **A row that scrolls sideways (tabs, chips) never only hides its scrollbar:** a normal mouse can't scroll it. Fade the edge where more
  is hidden; with a mouse also an arrow button on that side, which turns pale at the end and leaves only when the pointer does. A chosen
  or focused item scrolls fully into view. First ask if fewer items or a "Filters" button would do.
