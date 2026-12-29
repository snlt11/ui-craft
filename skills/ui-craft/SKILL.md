---
name: ui-craft
description: 'Picks the right UI guide for frontend and mobile work. Use when building, changing or reviewing a screen, form, table, list, menu, dialog, toast, bottom sheet, chart, date or number display, UI text, loading state, keyboard access or responsive / phone layout in any web or mobile app. Also use to study, extract or copy the style of a website, picture, video or app, to build "in the style of" something, or when a project has a taste/ folder (part "taste-pro").'
---

# ui-craft: load only the UI guide the task needs

The guides are in `~/.claude/skill-library/batu-skills/skills/<name>/SKILL.md`. They are not loaded by
themselves. Each is 6–40 KB, so:

0. **Always first, for every UI task and every design suggestion (must):** read `~/.claude/standards/unslop-ui.md`, the one main file of the user's own
   rules, then load every topic of its table that fits in one command, for example `~/.claude/bin/ui-rules look sizes phone forms`. The guides below come after that.
1. Pick **1 guide, 2 at most**, from the table below. No direct match → look for one whose idea helps; still none → use none.
2. `grep -n '^## ' <guide>`, then read only the sections the task needs.
3. **Load the skill `motion-craft` by yourself (Skill tool), the user never has to name it,** as soon as the task touches anything that moves or
   answers a touch: a transition or animation, menu, dialog, sheet, drawer, toast, tooltip, tabs, press feedback, swipe, drag, hold to delete,
   loading to done, or "it jumps / stutters / feels slow". It does not count as one of the 2 guides. Only text, colours or spacing: not needed.
4. Tell the user in one line which guide you used.
   **New screen, new design or redesign:** also load `frontend-design:frontend-design` (redesign: read `unslop-redesign.md` too).
   **Before the app code: at least 3 clickable demos, named by their idea (`a-one-page.html`, `b-steps.html`, `c-split-view.html`)**, in `~/ui-demos/<project>/design/<screen>/`, then wait for the user's letter (rules and exceptions: `ui-rules suggest`).
5. When the UI task is done, follow "Learn after every UI task" in `~/.claude/standards/unslop-ui.md`.

## Which rules win (highest first)

1. The user's request and the project's own rules, components, colours and fonts.
2. `~/.claude/standards/unslop-ui.md` and its topic files in `~/.claude/standards/ui/` (no template decoration; motion only when it explains a change)
   and `react-admin-stack.md`.
3. The guide. Take its behaviour, accessibility and correctness advice; skip any look or motion that breaks 1 or 2.

Use the project's existing library first (shadcn / Radix, TanStack Table, sonner…). Don't copy a guide's `.js` / `.css`
file into a project, or add a dependency, without the user's OK.

## A guide, tip or example is a reference: think, then decide

Most of them don't fit the task directly. Don't copy them, and don't drop them for that reason:

1. **Find the idea behind it.** "Turn the suitcase around its middle" means "things turn around their own middle".
2. **Look for the same problem in this screen:** what does this user do here, and where would the idea help them?
3. **Decide by yourself:** use it as it is, use only the idea in the project's own components, or leave it out. It must make the
   user's work faster or clearer; if it only looks nice, leave it out. New behaviour or a business rule: ask the user first.
4. **Say it in one line:** "From `<guide>` I used <idea> for <place>", or why nothing was used.

The same for a link the user sends: first the direct rule, then the indirect one with an example from a shop app, and only then
"not useful", with the reason. Things the user refused stay out.

## taste-pro: learning a style from a website, picture, video or app (automatic)

**Use it by yourself, the user never has to name it,** as soon as a source for a style is there: a link to a website or app they like, "study / copy / extract this style", "build it like this", a picture or
video of a UI, or a `taste/` folder in the project. Read `taste-pro/taste-pro.md` in this folder and follow it; say in one line that you used it.

| The user wants | How much |
|---|---|
| to study a post, video or picture | small: measure sizes, gaps, colours, times from full-size frames; then rules, no canvas |
| to know why a website is good | `measure.mjs site` and `motion.mjs`, then the values and 3 to 6 rules |
| to build in that style, or save it | everything, with the canvas in the project's `taste/` folder |

1. **Numbers come from measuring, composition and feeling from looking.** When they disagree, the number wins for a size, the picture for what is plainly wrong to see.
2. **Movement too:** scroll down **and up**, point at the buttons, open a menu.
3. **At the end the original and mine side by side,** at five places of the page.
4. **Take the style, not the things:** no logos, pictures, texts or paid fonts. The user's own rules still win.

## Which guide (all 36 are automatic when they fit)

| The task touches | Guide |
|---|---|
| phone / tablet layout, breakpoints, mobile navigation, table on a phone | `responsive-strategy` |
| breadcrumbs, the path to a page, going one level up | `breadcrumb-trails` |
| buttons, hover, press, focus, disabled, touch targets | `interaction-states` |
| keyboard use, focus after closing a dialog, accessibility | `focus-flow` |
| data tables: sort, sticky header, selection, empty / loading rows | `table-behaviors` |
| numbers, money, percent, units, relative time, long text | `data-formatting` |
| date and time input | `date-craft` |
| button labels, error messages, empty states | `ux-writing` |
| Title Case or Sentence case consistency | `ui-casing` |
| skeletons, spinners, slow pages, optimistic updates | `perceived-speed` |
| toasts and notifications | `toast-stack` |
| submenus, tooltips, hover cards | `hover-intent` |
| any movement: how long, swipe, hold to delete, "it jumps / stutters / feels slow" | skill `motion-craft` (the user's own, comes before the guides below) |
| bottom sheets, swipe, drag on touch screens | `drag-physics` |
| quotes, dashes, line length, line breaks | `typography-details` |
| split panes, resizable sidebar | `resizable-panels` |
| rich-text editor, slash menu | `editor-craft` |
| video or audio player | `media-controls` |
| drag to select many items | `marquee-select` |
| whiteboard, node editor, map-like board | `canvas-navigation`, `smart-guides` |
| rows added, removed, sorted, filtered or reordered on screen | `list-motion` |
| numbers or text that change live, streamed AI replies | `text-motion` |
| charts that switch range or update | `chart-motion` |
| one button with two states whose icon changes (menu / close, plus / minus, copy / copied) | `icon-morphs` |
| moving between pages, list to detail, Back | `page-transitions` |
| opening and closing menus, dialogs, sheets | `surface-morph` |
| card edges, hairlines, image and avatar outlines | `blended-strokes` |
| small cover or thumbnail that needs a bigger preview | `hover-picture-in-picture` |
| custom pointer in a canvas, editor or showcase page | `cursor-craft` |
| glass surfaces, when the project's design already uses glass | `liquid-glass` |
| spot art for empty states or onboarding, when the project has no art of its own | `line-illustrations` |
| a set of 3D icons, when the design calls for them | `dimensional-icons` |
| calendar, timeline or plan with levels of detail (year, month, week), pinch to zoom | `semantic-zoom` |
| long sorted list by name, over about 60 rows (contacts, products): A to Z strip at the side | `index-rails` |
| album, listing or product card with several photos behind one small picture | `thumbnail-scrubs` |
| AI, scanned or translated text where some words are unsure | `confidence-marks` |

Motion must explain a change the user caused or needs to notice, stay short, and respect reduced motion. No decoration
just because a guide exists. **Always ask first** before the `dimensional-icons` generator: it sends prompts to a paid image API.

## Mobile

- **Any phone screen or mobile app:** same rules as the web, `~/.claude/standards/unslop-ui.md` with the topic `phone`.
- **Phone browser / PWA / web view:** use the guides as written.
- **React Native, Expo, Flutter, SwiftUI, Kotlin:** the guides are written for the web, with no native code. Use only the
  ideas (wording, formatting, touch size, sheet behaviour) and build them with the platform's own components.

## Scripts

The guides include `scripts/check-*.mjs`. They come from another author: ask the user before running any of them on a project.

Source, version and how to update: `~/.claude/skill-library/batu-skills/SOURCE.txt`.
