# Files in an app: invoices, contracts, photos, Excel (computer first)

## The list of files

- **A file says whose it is and what is in it, not only its name:** logo and name of the customer or supplier, the title in plain words ("Purchase order", not `PO_final_2.pdf`), two lines of what is inside, who
  added it, the date. The kind (PDF, Excel) stands small at the right end with its sign; this sign may have the known colour (PDF red, Excel green, Word blue), nothing else on the card.
- **Grouped by time with a count:** "Earlier this month 4", "September 2026 3". Tabs above by kind with their numbers. A switch between cards and table; the app remembers it.
- **Pointing at a card** makes only its edge a little darker, and "..." takes the place of the kind. Nothing moves.

## Reading a file without leaving the page ("document reader")

- **A click opens the file over the list,** and the list stays where it was: with Esc or X I am back at the same row. No new tab, no download only to look.
- **The window can be moved and made bigger,** so I can compare the file with the page behind it, and it can fill the page area; the side menu stays. The app remembers the last size. On a phone: always the full
  screen with a visible X.
- **One line at the top tells everything:** sign, file name, then grey: customer, size, date. At the right: window or full, copy link, download, "..." and, apart from them, X. Delete goes into "...", never beside
  download.
- **The paper looks like paper:** white on light grey (`#f2f2f2`), its real shape, 80 inner edge, centred. Excel and CSV look like a sheet with column letters, fixed headings and their tabs at the bottom.
- **Something wrong on the paper: mark the wrong number, not the whole row.** A coloured row is loud on a calm page and still does not say which number is wrong. My choice: a thin pen circle
  around the number (2026-12-29), in the colour of the words that explain it below.
- **The same reader everywhere:** from the file list, from a customer, from an invoice.
- **It can't be shown? Say it** ("This kind can't be shown here") with "Download". While it loads: an empty sheet of the same size, no jump.
- **For the developer:** PDF and photos can be shown simply; Word, Excel and slides need a library or a conversion on the server: ask me first. A private file has a link that ends after a short time, and a file from
  outside (HTML, SVG) never runs inside the app.
