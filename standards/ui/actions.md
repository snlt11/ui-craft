# Buttons, choices, sending, deleting

## Buttons and choices

- **A button answers when the finger touches it** (slightly smaller or darker), acts when the finger leaves, and keeps its width. Saving a form: the words "Saving",
  then "Saved" inside it. Any other wait: a spinner in the middle over the hidden label. At a till: neither, the result is there.
- **A choice shows what it means before I confirm:** pick "2 months" and the next payment date and the money change at once ("You won't be charged
  $24"), and the button repeats it ("Pause 2 months"). The same for a discount, a new price for many products, a due date.
  **Trying is free:** I can drag or type a value and see the result ("$220 is fine, then $54 a day") before anything is saved.
- **Quick add** (a customer, a product, a task) asks for one thing, the name, with the cursor already in it. The rest stands under it as small buttons
  that show their value or are empty ("Due date"). The top line says where it goes ("Finance, New task"). To add many in a row: a switch
  "Create more" saves, empties the name and stays open.
- **A switch works at once, a form waits for "Save":** never both in one block, or nobody knows what is saved. A switch that gives power (admin access) does not
  stand beside harmless ones and asks first.
- **A switch says its result:** "Hide from the till" becomes "4 products hidden from the till", and those products show it too.
- **Moving something shows both ends as a pair,** each with picture and name: "Main store" to "Branch 2" for stock, from account to account for money.
- **When reality follows later, both are shown:** what I set and what is done so far ("Print 40 labels", "12 of 40 printed"), so nobody presses again.
- **The most used button is the easiest to reach:** at the bottom in thumb reach on a phone, always in the same place, never beside a
  dangerous one.
- **The button says what comes next,** and the next screen keeps the promise: "Choose a photo" opens the files, "Create an account" the form. "Get started" and "Continue" alone make me guess. An export names
  what I get: "Excel, 214 rows", "PDF for printing", not only an arrow down.
- **The keyboard's place is always visible:** a ring of 2 to 3px with a gap of 2px around the button or field, contrast at least 3, only for keyboard use (`:focus-visible`), not cut off by a scrolling box. Never
  `outline: none` without another sign. Check: go through the page with Tab and back; I always know what Enter will do.
- **I never lose my place:** after saving, going back or a jump, the page is where I left it and the new or changed row is lit up for a moment.
- **A fast double tap does the action once.** When a row or dialog goes away, keyboard focus moves to the next sensible control.

## Undo, sending, deleting

- **Undo after every change that can be taken back,** instead of "Are you sure?". Ask first only when it can't: a posted sale or
  stock, money, deleting for good.
- **The button turns into its result with "Undo" in the same place** ("Rent paid, Undo") and a small ring shows how long Undo still works. Then the next
  open one stands there, ready ("Pay electricity"), so a row of bills or orders is done one after another.
- **Something that can't be called back waits a few seconds first** (a message to a customer, an email to 200 people): the same button becomes
  "Cancel" with the seconds counting down (5 to 10), and only then it is sent. Never at a till. New behaviour: propose it first.
- **Before sending, I see what will be sent, in words I know:** the customer's name, the store, the amount, not a code or an ID. After sending,
  the same card stands in the list.
- **The more an action destroys, the more effort it takes:** a cart line goes with one tap and Undo, a product asks once, deleting a whole
  shop asks for its name.
- **Deleting or joining many things shows both sides first:** what goes and what stays ("2,914 copies go, 1,214 products stay"), with some of them to look at.
  Afterwards the same numbers say what happened.
