# Numbers, dates, messages, errors, empty pages, sample data, codes

- **An empty page says what you will get here,** in one sentence, with one button to start ("Add your first product, and you can sell it
  at Checkout", "Add product"). Never only "No products yet". A search or filter without a result says so and offers "Clear".
- **Realistic sample data,** never "lorem ipsum" or real customer data. **Never invent claims** ("10,000+ customers", "10x faster").
- **Dates and amounts are written one way in the whole app,** through the project's own formatter: one date format, one place for the
  currency, the same decimals in a column, amounts right-aligned, all digits equally wide (tabular) so a changing total does not wobble and the commas
  stand under each other: web `font-variant-numeric: tabular-nums`, React Native `fontVariant: ['tabular-nums']`. For timers, totals, percent, prices, number columns. Test: "1:11" and "0:58" are equally wide; if not, the
  font has no such digits: take another one for numbers. Never "1.4k" beside "1,250.00". A length of time is "4 h 30 min", never "4.30 hours".
- **A QR code or barcode is black on white,** with at least 4 of its small squares empty on each side, or some phones can't scan it.
- **A time after midnight says its day:** "1:00 AM, Sat, +1 day" for a shift that began on Friday. A place with another clock is named beside the time.
- **The unit is smaller and quieter than its number** (about 60%): "33,600 USD", "3 d 7 h". They still stay together on one line.
  A part of a whole shows the whole the same quiet way: "96 /142" orders packed. Also the decimals of a big amount ("24,580" dark, ".00" grey).
- **Under an important number stands what it means:** "3 left. Order before Friday." One short sentence, only when it is calculated from real data.
- **No message for what I can see:** a switch that moved, a row that is gone or a saved field needs no "Success!". A message only for something I can't see (sent to
  the printer, saved offline) or can undo.
- **An error says what happened and the button does the way out:** "Your card expired in November. Pay with another card." with "Change card", never "Oops! Something
  went wrong" with "Try again" when trying again can't help. It stands beside the thing it is about. Cause really unknown: say what is safe ("The sale is saved").
- **Words of the people who use it, not of the system:** "Charger: unplugged", not "Umbilical cable: disconnected"; "Low stock", not "Threshold reached".
- **A status says who acts next:** "Will try again at 3 PM" (the app does it) is not "Failed, needs you" (I must do it). "Partly paid" and "Partly delivered" are own
  states, never shown as "Paid" or "Failed". Which states exist is a business rule: ask me.
