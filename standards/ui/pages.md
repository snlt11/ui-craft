# Special pages: one thing, first setup, checkout and discounts, plans and prices

## The page of one thing (an invoice, a purchase order, a customer)

- **It answers in this order:** the amount and its status, by when, who; one main action, one second, the rest in "..."; what will happen next, with
  dates (reminders); what has happened (sent, opened, paid). Beside it the paper itself, exactly as the customer sees it.
- **Something on its way shows both ends and where it is:** "Main store" to "Branch 2", sent 9:10 AM, then "Arrived" with who took it. A time left only when it is really known.
- **Up and down arrows at the top go to the next one** in the list I came from, so I can work through ten invoices without going back.
- **Something locked says why and what to do instead:** "Sent invoices can't be changed. Void it and make a copy." Not only a grey button.
- **Changes that are not live yet stand in one quiet line at the top,** with what is still wrong ("1 to fix", a click goes there) and "Discard".
- **Editing happens in the same place:** the fields appear exactly where the values stood, nothing else moves. "Edit" becomes "Cancel" and "Save", the cursor
  stands in the first field, Esc cancels. No second window for a few fields.
- **What people need somewhere else is copied with one tap** (phone number, order number, address): "Copied" stands for a moment where the value was. A small
  copy icon is always visible on a phone, there is no hover.
- **Data from another place says how fresh it is:** "Synced 9:31 AM" with a button to do it now; while it runs, the button itself shows it, and then the time
  changes. The same for offline sales and stock numbers.

## First setup and settings

- **I see the result while I type:** the real screen stands beside the form and fills in letter by letter; what is not known yet is a grey bar.
  It shows the part this question is about (name: the account menu, shop name: the side menu). The same for a receipt's logo and footer, a
  price label, a product tile. On a phone: only that one part, small, above the field, or none. New in an existing app: propose it first.
- **Ask only what the app can't know:** at most 3 short steps, the email, time zone and usual hours already filled in and easy to change.
  Everything else waits until it is needed.
- **A list of things to do:** the open ones on top, only the next one is unfolded with its button, the finished ones go down under "Completed (3)", which
  can fold. When all are done, the next real action stands in the same place. Good for a new shop, a stock count, closing the day.
- **That list never stands in the way ("onboarding widget"):** folded it is one small bar in a corner with a ring and "2 of 5", so I can work beside it. A click opens the list, a click on a
  step opens the step in the same place with an arrow back. On a phone it is a card on the first page, not a floating one.
- **Each step shows and leads:** a small picture of the real screen where it happens, two short lines why, one button that goes to the real place ("Add a product"), and "Skip". The step gets its
  tick only when the thing is really done (the product exists), not when the button was pressed, and also when I did it without the widget. Skipped steps can be found again in the settings.
- **After the last step it goes away for good,** with one line and the next real action. No celebration, no "You're all set! You're good to go!".
- **The parts of a bigger job stand as equal cards ("progress cards"):** icon at the top left, status tag at the top right on one line with it, name, one sentence about what is done there.
  All cards are equally high, also with a short text. A part without a status shows its count ("3 photos"), one that waits for another says for which. For opening a new shop, a stock
  count, the areas of the settings. With more than about 9 it becomes a list.
- **An optional field says so, and what happens without it:** "Add a logo (optional). Without one we use your initials."
- **The end of a setup opens the finished thing at once,** with the first real action ("Add your first product"). Never a "ready" message
  while the old form still stands there with a pale button.

## Checkout and discounts

- **A discount changes the total where it stands:** the old total crossed out and pale, the new one beside it, dark ("55,000" then "35,000"), at the same moment. Above it the
  discount has its own line with its name and a minus ("FIRSTBUY, -20,000"), so the lines always add up to the total, also on the receipt.
- **The old total may peel off like a sticker** and show the new one under it: my choice for a coupon at the customer's own checkout (website, app), and **only there**. Ready and tested:
  `motion-craft/code/coupon-peel.js`. 0.6 seconds, the real number is right from the first moment, the new total lies on one flat light colour, no party pictures or stars. Never at a
  till, in admin pages or for anything else; with "reduce motion" the total just changes. On a narrow phone the old total stands above the new one.
- **The code field is closed at first** ("Enter a code"): somebody without a code does not leave to search for one. It accepts small letters and spaces, and checks by itself.
- **The answer stands in the field:** a tick when it works, and an X to take the code away, which brings the old total back. If not, the real reason and what would help: "Ended on
  Dec 25", "From 50,000, 8,000 more to go". Never only "Invalid code".
- **Rules of a discount are business rules:** more than one at a time, on delivery or tax, who may give one at the till: ask me.

## Plans and prices

- **Under the plan's name stands who it is for** ("For shops with 1 or 2 stores"), not a slogan.
- **The full price in plain sight:** the amount with its period, what is really paid and when, tax. No star, no fine print.
- **Monthly or yearly is a visible switch,** with the real saving in money, not a link.
- **The 3 to 5 points that decide,** then "See all 10 features". The button says what happens ("Start 14-day free trial").
- **The last worry is answered under the button** ("Cancel anytime"), only when it is true.
