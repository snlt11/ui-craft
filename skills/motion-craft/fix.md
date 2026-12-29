# It feels wrong: find the cause first

Make it happen again on the device where it feels wrong. Watch it at a quarter of the speed. Change **one** thing, look again. First the curve, then the time.

| What I say | Look here first | Then |
|---|---|---|
| "It is slow" | movement on something done all day: remove it | `ease-in`, a `delay`, over 300 ms |
| "It is stiff, like a robot" | even speed (`linear`) on something that moves | the weak standard `ease` |
| "It looks cheap" | starts from size zero, or grows from the middle and not from its button | parts with different times; closes another way than it opened |
| "It jumps" | `@keyframes` started again; use a transition | space not kept for new content; `height: auto` |
| "It stutters" every time | width, height, top, shadow or blur is animated | a state change per finger movement |
| "It stutters" only sometimes | heavy work starts at the same moment | a list or picture loads in the middle |
| "It flickers under the mouse" | the element moves away from the pointer | hover styles on a touch screen |
| "The sheet does not follow my finger" | a transition is still on while dragging | the place is saved in React state |
| "It closed, but I only scrolled" | no 10 px wait, or a cancelled touch counts as a swipe | the scrolling list is the handle |
| "It never closes nicely" | removed from the page before the movement ends | no `key` inside `AnimatePresence` |

No line fits? Ask again if it should move at all. Removing it is often the best repair.
