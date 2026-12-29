# Menus, dialogs, sheets, tooltips

- **A hint or tooltip is centred on its button with its text on one line,** never squeezed to the button's width.
- **Never open a dialog from a dialog.** Use a second step inside the first, or a page.
- **A menu, tooltip or dialog under its neighbour or cut off: never a bigger `z-index`.** The number only counts inside its parent's layer. A parent
  with its own `z-index`, `opacity`, `transform`, `filter`, `isolation` or `will-change` traps it, `overflow: hidden` cuts it. Take that off the parent, or
  open it outside (the project's portal, or `popover`). Few fixed layers per app: page, sticky bar, menu, dialog, message. Check: open the last row's menu.
- **A sheet that covers the whole screen has a visible back or close button.** A grab bar alone is not seen; it also answers a tap.
- **A sheet, panel or keyboard never covers the thing it is about:** the page moves so that the chosen row, the field being typed in, the
  total, or a whole route on a map stays visible in the free part above it.
- **A bottom sheet's background continues below the screen edge,** so pulling it up shows no gap.
