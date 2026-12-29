# Forms and fields

## Fields

- **Errors are patient:** a field shows its error when I leave it, not while I am still typing. Once the error is there, it goes
  away at the moment the value is right.
- **A field accepts what people type:** spaces, dashes and commas in phone numbers, codes and amounts are cleaned by the
  app, never refused.
- **Long numbers are shown in groups** (09 7712 34567, 16 digits in fours). Copying gives the plain number.
- **A field with conditions shows only what is still missing** ("One symbol"), and it goes away when it is done. Not a list of five red lines.
- **A word that judges ("Weak", "Good", "Strong") agrees with the conditions:** never "Good" while one that must be met is still open.
- **Make the mistake impossible before you explain it:** only days that can be chosen, a number pad for amounts, the unit beside the field.
- **When the app understands my words, it shows what it understood,** at once and exactly: "next fri 3pm" becomes "Fri, Dec 18, 3:00 PM, in 9 days", "20k"
  becomes "20,000". People mean different things with "next Friday", so I can see it and correct it before I save. Not understood: it says so, never a silent guess.
- **Search or create in one field:** I type a name; if it exists I pick it, if not, the last line says 'Create "Brand designer"' and Enter does it, without leaving the form. For
  a category, a supplier, a unit. Similar names stand above it, so a typing mistake does not become a second "Beverages".
- **A long list to choose from (country, bank, category, supplier) starts with the 2 to 4 likely ones,** then a thin line, then all from A to Z, where they stand again. Likely = what I or this shop used last, or what
  the device already tells (its language and time zone). The most likely one is already chosen. Never ask for my location only for this. The search field is on top with the cursor in it and finds the name, my own
  language and the code ("95"). Under about 8 entries: no such part. A pasted number with +95 changes the country by itself.
- **A date range** has ready choices first (Today, Yesterday, Last 7 days, This month), then the calendar. Under it stands the exact result with its
  length: "Dec 3 – 9, 2026, 7 days". A ready choice works at once, an own range after the second day. Today is marked. The calendar keeps
  its height in every month (space for 6 weeks). On a phone one month, on a computer two. Details for all date and time input: guide `date-craft` (through `ui-craft`).
- **A range of prices or amounts shows where the things are ("histogram slider"):** small bars above the line, dark inside my range, grey outside, and the range in numbers ("$40 – $260"). So I don't
  choose a part with nothing in it. The two ends can also be typed: a finger can't hit an exact price. For filters with many products or invoices, not for 10 rows.
- **A code from an SMS or email ("one-time code"):** says where it was sent with most of the number hidden ("Sent to 09 ••• 42"), takes the whole code when I paste it, offers the phone's own suggestion
  (`autocomplete="one-time-code"`), and checks by itself after the last digit. Under it one line that changes: "Resend in 0:12", "Resend", "Verified", or what was wrong. It is one field for
  the keyboard and the screen reader, also when it looks like 4 boxes. How often and how long a code works: ask me.
- **A number with minus and plus says its limit before I reach it:** "Max 6 per table", "12 in stock". At the limit the plus turns pale, and the number can also be typed.
- **No raw browser controls** (`<select>`, date, file, checkbox): the project's own component, or styled, with its own arrow.
- **Things you can count are shown as separate parts:** step 2 of 5 is five pieces with a gap that is still visible at the real size, not one
  smooth bar. A smooth bar is for percent.

## A long form

- **In groups with names:** on a computer the group's name stands at the left ("Price", "Stock"), its 2 to 4 fields at the right, a thin line between the groups. On a phone the
  name stands above. A question uses the real name: "Where will Sam work?"
- **The free side shows the thing as it will be,** and what is missing: "Supplier: not added yet". It fills in at once while I type. For a new product: its tile and its label.
  Only on a computer; not in a form with 3 fields.
- **Several photos** stand as one row of small pictures beside a fixed "+" tile; a new one lands in the row, the form keeps its height. For a supplier's invoice, a product.
- **One photo (a profile, a logo) lands where it will be seen:** the empty circle or square is the drop place and the button, lights up when a file is above it, its edge fills while it uploads, then the
  photo stands in it. Nothing jumps. Clicking works as well as dragging. Too big or the wrong kind: said there, with the limit.
- **Help and "Create new" stand on the line of the label they belong to,** at its right end, never under the field where they look like the next question.
- **An open list never half covers the next question:** it makes room, or lies clearly above with its own edge and shadow.
- **"Back" and "Save and continue" stay visible at the bottom,** however long the form is. What I typed is kept when I go back.

## Help before a mistake

- **Remind quietly, at the place where the fix is.** Example: the message says "I've attached the invoice" but there is no
  file, so the attach button opens to "Attach invoice" with a small X. No popup, nothing blocked, gone after the X.
- **After the fix, the same place shows the result:** a small preview, the file name, its size and an X to remove it.
- It is new behaviour, so **propose it to me first**. Never add such a hint on your own.
