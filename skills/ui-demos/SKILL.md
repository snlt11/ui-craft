---
name: ui-demos
description: Makes at least 3 different clickable HTML demos of a screen, so the user can choose a design before any app code is written. Use when the user types /ui-demos with a wish, asks for demos, samples or design options, or answers with a letter for demos made before.
argument-hint: "<what you want> [number] | <letter> | <mix, like: b with the menu of a>"
---

# ui-demos: choose a design before it is built

Rules for demos (names, folder, quality, exceptions): `~/.claude/bin/ui-rules suggest`. This file is only the way through them.

**What the user typed decides:**

| Typed | Do |
|---|---|
| a wish ("checkout page for my-shop") | make 3 demos |
| a wish and a number ("5 login pages") | that many, never under 3 |
| a letter ("b") | the choice, see "After the answer" |
| a mix ("b with the menu of a") | one more demo with the next letter, then ask again |
| nothing | ask in one line: which project and which screen, with the best guess from this chat |

## Make them

1. Turn the wish into a clear prompt in 1 to 3 lines (project, screen, who uses it, what matters most). Go on without waiting. Ask only when the project or the screen is unclear.
2. Load `ui-craft` and the topics that fit, always with `suggest` and `premium`. Look at the project's real colours, font, components and words (read only). No project: folder name `ui-ideas`, one calm accent.
3. Write the ideas in one line each before building. They differ in how the work is done, not in colour. Two sound alike: replace one.
4. Build them in `~/ui-demos/<project>/design/<screen>/`. A folder with older demos: go on with the next letters, overwrite nothing.
5. Check each one in the browser on a phone and a computer width: `ui-consistent`, `ui-smell`, every button, and look at the screenshots myself.
6. Show the paths, one line for each, the recommendation with its reason, and stop. No app code yet.

## After the answer

1. `~/.claude/bin/ui-demos chosen <the folder> <letter>`, only after the user really answered.
2. The wish was to build it, or the user says so: build the chosen design in the app and compare both side by side. Only demos were wanted: ask "Build b in the app now?".
