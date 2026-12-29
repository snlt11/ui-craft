# Movement on the web

Cheapest first: CSS transition, then `element.animate()`, then a movement library the project already has. No new package without my OK.

- **Use `transition`, not `@keyframes`, for things that open and close.** A transition turns around from where it is, keyframes start again from
  zero and jump. Name the properties, never `transition: all`.
- **Growing out of the button:** `transform-origin` at the button. Radix / shadcn give it ready: `var(--radix-popover-content-transform-origin)`.
- **Hover only for a mouse:** `@media (hover: hover) and (pointer: fine)`. Move an inner part, not the element itself, or it flickers.
- **In React:** no state change per finger movement. Write `style.transform` directly, keep state for "open" and "closed".
- **`will-change: transform`** only when a test shows a small jump, and only while it moves.

## Press, menu, sheet

```css
.press { transition: transform 120ms cubic-bezier(0.22, 1, 0.36, 1); touch-action: manipulation; }
.press:active { transform: scale(0.97); }

.menu { transform-origin: top right; opacity: 0; transform: scale(0.96); visibility: hidden;
  transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), opacity 140ms, visibility 0s 140ms; }
.menu[data-open] { opacity: 1; transform: none; visibility: visible; transition-duration: 180ms, 180ms, 0s; transition-delay: 0s; }

@media (prefers-reduced-motion: reduce) {
  .press:active { transform: none; opacity: 0.7; }
  .menu, .menu[data-open] { transform: none; }
}
```

## Swipe a sheet away, hold to delete

Ready and tested in a real browser: `code/swipe-to-close.js`, `code/hold-to-confirm.js`. Use them only when the project's own drawer can't do it. Rewrite them in
the project's style.

- The handle or header is dragged, not the scrolling content. It needs `touch-action: none`; a row swiped sideways needs `touch-action: pan-y`.
- The timer decides when a hold is done, not the end of the animation.

## Lists and pages

- **A row that is added or removed:** fade it, and let the others move with `transform` (measure before and after once, then animate the difference).
- **Height of an opening row:** `grid-template-rows: 0fr` to `1fr` is fine for one small row, not for a long page.
- **From page to page:** none by default. One shared thing (photo, title) may travel with the View Transitions API, only where it exists already.
