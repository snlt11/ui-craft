# UI rules: the one main file (strict)

Never ship an "AI-generated" look. "Slop" = a screen that looks machine-made: extra text, extra boxes, extra colours. These rules apply to every new screen,
page, email or redesign in any project. A UI that breaks one is not done: redo it before showing it to me.

- **Same standard everywhere:** web, phone, tablet and mobile app.
- **Which rule wins:** my words now, the project's own design and brand, the topic files and this file, then guides and skills.
- **When I ask for a redesign:** also `unslop-redesign.md`. All are in `~/.claude/standards/`.

## STEP 1, always: load the topic files

This file is for every screen. The rest stands in small files in `~/.claude/standards/ui/`. **Before the first change, load every one that fits**, all in one
command, for example `~/.claude/bin/ui-rules look sizes phone forms`, and tell me in one line which ones. Not sure if one fits: load it. A hook
refuses UI edits until this is done. The task grows (a sheet is added)? Load the next one then.

| The task touches | File |
|---|---|
| a new app, a sample, a new design, or "it looks cheap" | `premium` |
| only when I ask for a glass look | `glass` |
| any change you can see: colour, borders, shadows, icons, photos | `look` |
| **always with it:** gaps, heights, edges, text sizes, consistency | `sizes` |
| a phone, a tablet, a mobile app, the bottom bar, a till | `phone` |
| a public website: footer, landing page, company page | `website` |
| the side menu of an admin or computer app | `sidemenu` |
| a new admin or office app: the whole frame, greys, page of one customer | `admin` |
| dashboard, number cards, charts, calendar, plan by days | `dashboard` |
| files, documents, a PDF or Excel shown in the app | `files` |
| list, table, filters, search, tags, selecting rows, scrolling | `lists` |
| anything with a status: draft, ordered, paid, late, failed | `status` |
| form, field, search field, date input | `forms` |
| button, switch, choice, undo, send, delete | `actions` |
| menu, dialog, sheet, tooltip, something hidden behind something | `menus` |
| loading, progress, import / export, "it jumps" | `waiting` |
| anything that moves (with the skill `motion-craft`) | `movement` |
| page of one invoice / order / customer, first setup, checkout, discount, plans and prices | `pages` |
| numbers, dates, money, messages, errors, empty page, sample data, QR code | `words` |
| **a new screen, redesign, new component or layout change (3 HTML demos first)**, I want ideas, or I dislike a look | `suggest` |

## Rules for every screen

1. **Start from a real screen of the project.** Copy its layout, spacing, components and alignment, left-aligned like the rest
   (reuse the login layout for a public page). Never a new standalone hero or a lone centred white card on a flat brand colour.
2. **Real brand assets only.** The project's logo files, font and colour tokens. Every image path must exist, else use no image.
   Never type the brand name as a logo ("ACME" in spaced capitals with a small "Orders" under it), never fall back to
   system fonts, never add new colours: one accent, the brand primary, and its own family (green to lime is fine, purple to red is not).
3. **No template decoration** unless I ask for it:
   - pill/badge "eyebrow" above a heading; ALL-CAPS or letter-spaced labels; a coloured bar on the left edge of anything;
   - a live dot, except on the one thing really happening now (a call you can join);
   - big number with a small label (countdowns, KPIs) when plain text says it. A dashboard or report may have number cards: `ui/dashboard.md`;
   - gradients (only exception: the side menu fade in `ui/sidemenu.md`), glows, blobs, glassmorphism, drop shadows on everything;
   - emoji as icons, decorative icons, sparkle icons for AI, `→` in buttons, `A · B · C` meta lines;
   - lines, dots or a grid as a page background; numbers (01, 02, 03) before things that are not steps in an order;
   - odd characters: `¶`, `§ 1`, a long dash between phrases, "..." as a pause, quotes around a button name;
   - fade/slide-in on page load or scroll. Short motion that explains a change is fine: `ui/movement.md`.
4. **Plain, specific words,** mine where I gave them. A heading names the thing ("Files", not "Your files, finally free"), a button
   says the action ("Send invite"), never "Submit", "OK", "Confirm" or "Let's go!". Banned: "to serve you better", "thank you for
   your patience", "seamless", "effortless", "elevate", "unlock", "cutting-edge", "reimagined", "everything in one place", "we're
   working hard", slogans like "X, not Y", promises nobody checked ("your data is safe").
5. **Then delete more:** every welcome line, stat tile, filter, helper text or line the job works without, above all text that
   repeats the label or the button. Extra detail goes to a tooltip or an "expand"; what is needed to finish the task stays visible
   (phones have no hover). In an existing app, ask me before removing a feature or real data. A word taken off the screen stays as the control's
   name for screen readers (`aria-label`).
6. **Cleaning an existing screen:** the whole screen for one thing at a time: spacing, corners, alignment, icons, words, colour.
   **A whole app ("audit", "make it consistent"):** first count with a script every gap, inner spacing, border, corner and text size that is used, and how
   often. Join the near ones into a short list, show me the list, then change the shared values and components, not page by page. Another font or
   icon set changes everything: ask first. "Delete a lot" means lines, boxes and words, never a feature or data.
7. **Switching areas (admin to a customer's portal):** no full-width warning banner, no page reload. The place stands at the top of
   the sidebar (its name and a "Back to …" link).

- **Work on the main screen,** where the real job is done, not only the home page. **Study 2 or 3 good real apps first** for a common
  screen (checkout, login, booking) and keep the order people know, e.g. the total just above the pay button.
- **Nobody should have to think:** a new worker sees in 5 seconds where they are, what they can do here and which button comes next. What can be pressed looks
  like it, what can't does not. Controls stand in the order of the real thing (tables like in the shop, days from left to right).
- **Each fact once per page,** each thing one name in the whole app, each control next to what it changes.
- **One filled main button per screen** (a dialog is its own screen), the others outlined or plain. It says what is missing, then what will happen: "Pick your first
  day", then "Reserve, 8 nights, €960". Never a grey button with no reason.
- **Same thing, same look:** one status, action or amount has the same colour, weight and wording everywhere. Same kind of choice, same
  control: four on/off settings are four switches.

## STRICT: the state check before I say "done" (user, 2026-12-27: never skip it)

Every screen I touch, and every screenshot I take of my own app, goes through this list. One "no" = not done.
"The web / the design has it too" is no excuse, and "the button works" is not a check of the look.

0. **Load the topic files of this task again if the chat was shortened since,** and go through each of their rules: kept, or does not apply.
1. **Choose every option once** (card, tab, chip, radio, store) with the shortest and the longest name. Nothing else may move, wrap, grow
   or change its box: a tick or badge sits on the icon or in space that is always kept.
2. **Cards of one group are the same height**, in every row, and line up inside: the name always has room for the same number of lines, so
   prices and buttons stand on one line.
3. **Selected, pressed and disabled keep all parts visible:** an icon box may not vanish into the selected colour.
4. **The X, back arrow and header buttons are level with the title** (same centre line, measured).
5. **Each state is seen, not only the first:** empty, filled, error, keyboard open, every language of the app, 320 and 402 wide, text at 200%, and the worst data a
   real shop can have (a real long name, never "aaaaaa"): a one-letter name, exactly 1 ("1 item"), 1,000 rows, no phone or photo. A missing
   value leaves no empty line and no lonely "—". Round initials use letters only ("Plan (test)" is not "P("); without letters an icon.
   Offline = the whole phone offline with its banner showing, not only a stopped server. With every banner on, open each
   full-screen window: its title and way back stay below the clock (a window ignores the space a banner took).
6. **Measure with a script** (left, right, height, radius, icon spacing) at phone, tablet and desktop size, and make the screen narrower
   step by step to 320 with a long name, a long title and the app's longest language: it reports where text wraps badly, is cut off or covered.
   **Always also run `~/.claude/bin/ui-consistent <page> "state: click #a; fill #b=TEXT" ...` with every state of the page** (also for a sample or a small HTML file). It finds what moves
   between states, words 2px off, a field wider than its neighbours, the same words in two looks, nearly equal gaps. Each finding is fixed or has a reason. Then I put the states
   side by side and look myself: a passed function test says nothing about the look.
   **And `~/.claude/bin/ui-smell <the files I changed>`:** it searches the code for stripes, gradients, capitals, "Oops", "Submit", huge z-index and more. A hit is a hint: look at it on the
   screen. Old hits in files I did not change are only reported.
7. **Put three different pages of the app side by side:** title, first row and main button stand on the same lines, with the same sizes, time format and
   way of naming buttons ("Book class", "Add booking", "Edit profile", not only "Edit").
8. **Every status on the screen is a tag from `ui/status.md`,** with its colour, seal and sign: search the page for each word like "Paid", "Draft", "Late".
9. **Read my own screenshot like the user,** beside an existing screen of the same app: go over it line by line and name every wrap, gap,
   height and edge that differs from its neighbour, before I look at what I came for. Could it be any other product's template? Redo it.
10. **Found one, or did the user point one out? Search the whole app for the same kind** in the same task, and add it to the measuring
   script (`ui-sweep` in the project's QA kit, if there is one).

## Learn after every UI task (automatic, no need to ask me)

After each UI task, and each time I correct a UI: "which mistake did I find or did you point out, and is there a rule that stops it?"

1. **Rule exists but was missed:** make its wording or its check clearer. No duplicate.
2. **No rule:** study the web or an installed guide first if it explains it better, then add one short rule in the file where it fits: the idea
   behind it, so it also helps in other screens (`ui-craft`, "A guide is a reference"), with one example.
3. **Only real lessons:** seen on screen, measured, said by me, or from a link I sent you to study. Never a guess, or a one-off taste of one
   project (that goes in its own CLAUDE.md).
4. **Put it into the topic file where it fits** (`ui/`), into this main file only when it is for every screen. Merge similar rules first, look for one that
   says the opposite. Main file at most about 120 lines, a topic file about 60: longer → split it and add a line to the table above.
5. Tell me in one line what was added, or "no new UI rule". Ask me first only to remove or loosen a rule, to add one that goes against another, or to install anything.
