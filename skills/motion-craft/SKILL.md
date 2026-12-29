---
name: motion-craft
description: The user's own guide for calm, fast movement in web and mobile apps. Use when adding, changing or reviewing an animation, transition, swipe, drag, bottom sheet, hold-to-delete, press feedback or tooltip timing, or when movement feels slow, jumpy, stiff or not smooth.
---

# motion-craft: movement that never gets in the way

1. **Which movement fits my taste** stands in `~/.claude/standards/ui/movement.md` (`ui-rules movement`; how often = how much, no bounce, till = none). It
   wins over this file. Read it first.
2. **The project's own component first** (its drawer, toast, dialog). This guide is for what is missing or feels wrong.
3. Read one more file, only when needed: `web.md` (CSS, React), `app.md` (React Native / Expo), `fix.md` (it feels wrong, find out why).

## Decide in this order (stop at the first "no")

1. **How often does one person see it?** 100 times a day: no movement. Many times a day: a press only. Sometimes: short. Rarely: may be nice.
2. **What is it for?** One word: answer, place (where did it come from or go), change (what is different now). No word, no movement.
3. **Who moves it?** A finger: it follows the finger exactly. The app: a short time with a soft stop.
4. **Which values?** From the table, not guessed.

## Times

| What | How long | Curve |
|---|---|---|
| Press | 100 to 150 ms | soft stop |
| Tooltip, small menu | 120 to 200 ms | soft stop |
| Dialog, sheet, side panel (web) | 200 to 300 ms | soft stop |
| The same in a mobile app | under 300 ms | soft stop |
| Something that slides from place to place on screen | 200 to 300 ms | slow, fast, slow |
| Closing any of them | about 20% shorter than opening | soft stop |
| A bar that shows time or a hold | the real time | even speed |

- Soft stop: `cubic-bezier(0.22, 1, 0.36, 1)`. Slow, fast, slow: `cubic-bezier(0.65, 0, 0.35, 1)`.
- Never `ease-in` for something that answers me: it starts slowly, just when I am looking. Bigger way = a little longer.

## The 9 rules

1. **Movement never blocks me.** Buttons work while something moves. A second tap turns it around from where it is now, it does not jump or
   start again.
2. **Things leave the way they came:** up from the bottom, so down again. A menu grows out of its button and goes back into it.
3. **A short quick swipe counts too,** not only a long one. Letting go too early: it goes back fast. Swiping back at the end means "no".
4. **Scrolling is not swiping.** Wait about 10 px, then decide for one direction and keep it. When the system takes the finger away
   (a call, a scroll), nothing is closed or deleted.
5. **The end feels soft.** Pulled past its end, a thing follows only a little (about 20%), no hard stop.
6. **Hold to delete:** a bar fills at even speed for about 0.8 s. Letting go or sliding off cancels at once. There is always a second way with a question
   (keyboard, screen reader). It is new behaviour: propose it first.
7. **Only move, scale and fade** (`transform`, `opacity`). Never animate width, height, margin, top or left of big things, no blur or shadow that changes
   on a big area. Slow phones show the difference.
8. **"Reduce motion" still answers:** no travelling and no growing, but colours, a short fade and dragging by finger stay.
9. **The first tooltip waits** (about 0.5 s), the next ones in the same row open at once, without movement.

## Also

- **One clock:** a panel and its dark background move together, and while I drag, the background follows the panel's position.
- **One entrance:** when a panel slides in, its content is already there. No second show inside it.
- **Heavy work waits a moment:** start the movement first, then load or calculate, or it stutters.
- **Never on page load, never in a circle:** something that moves without me asking pulls my eyes away. Only a real wait may turn.
- **Light to dark mode** changes at once, not each part by itself.

## Before saying done

- [ ] Tapped quickly 5 times, and turned around in the middle: no jump, right end state.
- [ ] Short swipe, long swipe, half and back, sideways, and scrolling over it.
- [ ] "Reduce motion" on. Keyboard only.
- [ ] Watched at a quarter of the speed (browser: Animations panel), then at full speed.
- [ ] A slow Android phone with a release build. Not possible? Say "not checked on a phone".

Where the ideas come from: `SOURCE.txt`. New lessons go in here, short, in the fitting file.

`code/coupon-peel.js` (the total peels off) is only for a coupon at a customer's checkout, see `ui/pages.md`.
