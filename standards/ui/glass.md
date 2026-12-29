# Glass style (only when I ask for "glass"; saved 2026-12-29)

My normal style stays calm and flat. When I say a project is glass, this file decides the look, and its ban in `unslop-ui.md` does not count for that project. Everything else stays:
contrast, sizes, status tags, no glow, no rainbow light. Optics and edge cases: guide `liquid-glass` (through `ui-craft`; its script only with my OK).

- **Glass is for things that float over content:** bottom bar, toolbar, round buttons on a photo, player, menu, a sheet over a map or photo. **Never** for tables, forms, list rows, cards
  with text or the whole page. Never glass on glass.
- **Something must lie behind it.** On an empty page glass is only a grey box. There the same family is solid: page `#f8f8f8`, white parts, a hairline and one soft shadow.
- **Not at a till and not in long admin work:** there only the bar may be glass, if at all.
- **Shape:** fully round bars 60 high, entries inside concentric (radius of the bar minus 4), round buttons 44 to 60, panels with corners of 24 to 28. A search button stands beside the bar.
- **Words on glass:** at least 16px half-bold for actions, 12px half-bold under icons; full ink only, no grey second level. The open entry stands on a nearly solid
  white fill: on light glass with the dark shade of the accent, on dark glass with black words (a pale fill on dark glass is too weak over a white page).
- **Light glass over bright things, dark glass over dark things;** all parts of one bar change together.
- **Movement:** the open mark slides (250 ms); a glass button may grow into its panel and back. Nothing shimmers or moves by itself.
- **Slow phones and settings:** at most 3 glass parts on a screen, never animate the blur. Solid when the system asks for less transparency or more contrast, or can't blur.
- **Expo / React Native:** needs a package (blur or the system's own glass): ask me first; on weak Android phones the solid version.

```css
.glass { --t: 255 255 255; --ink: #111315; color: var(--ink); background: rgb(var(--t) / .64); backdrop-filter: blur(14px) saturate(170%); -webkit-backdrop-filter: blur(14px) saturate(170%);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .45), inset 0 1px 1px rgb(255 255 255 / .7), 0 0 0 .5px rgb(0 0 0 / .12), 0 10px 30px -10px rgb(0 0 0 / .28); }
.glass.dark { --t: 18 18 20; --ink: #fff; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .14), inset 0 1px 1px rgb(255 255 255 / .25), 0 10px 30px -10px rgb(0 0 0 / .5); }
.glass [aria-current] { background: rgb(255 255 255 / .88); color: var(--accent-dark); box-shadow: 0 0 0 .5px rgb(0 0 0 / .1), 0 1px 3px rgb(0 0 0 / .1); }
.glass.dark [aria-current] { background: rgb(255 255 255 / .92); color: #111315; }
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) { .glass { background: rgb(var(--t)); backdrop-filter: none; -webkit-backdrop-filter: none; } }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .glass { background: rgb(var(--t) / .92); } }
```

**Check before "done":** lay the glass over white, over black and over the most colourful picture of the app, take a screenshot and measure each word against what is really behind it: at least 4.5.
