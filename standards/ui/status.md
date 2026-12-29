# Status tags: a must for every status, in every project (my choice, 2026-12-29)

**Every status in a list, on a card and on the page of one thing is a coloured tag:** a fully round, very light background, a small icon with a wavy edge like a
seal, and the word in the dark shade of the same colour. No dot, no plain word, no other badge.

- **New app or new page:** from the first version. **An app that exists already:** as soon as a task adds or touches a status, change the app's one shared status component, so
  all pages match, and say so in one line. No task touches a status: leave the app as it is. Never two status styles in one app.
- **The colour follows the meaning,** the same on every page. These are status colours only, never for buttons, cards or numbers; the app keeps its own accent.
- **Filled seal = decided or finished** (delivered, approved, failed). **Empty seal = still open** (ordered, in approval, on hold). **Half full = partly.** Draft has a dashed edge.
- **Every status has its own sign in the seal,** so it can be read without seeing colours, and always its word. At most 2 words ("Partly delivered", "3 days late").
- **One word for one meaning:** not "Released", "Ready", "Submitted" and "Completed" for the same thing, and never the same word in two colours.
- **Only states that really exist** in the app. Something without a row here takes the nearest meaning; never a new colour of my own.
- **Size in a list:** tag 34 high, icon 22, word 15 half-bold, 7 left, 7 between, 13 right. All tags start on one line with the heading "Status". Never two lines.
- **Yellow stays yellow (my choice, 2026-12-29):** a clear yellow with a nearly black word and seal. Never a brown word on cream: beside clean blue and red it looks muddy, like old paper. Yellow = waits for a
  decision, violet = planned; I like both, each keeps its own meaning.
- **Dark mode has its own pair** (dark background, light word), not the light one made paler.
- **Nothing moves** in a list, also not "in progress". One tag on the page of one thing may turn while something really runs.

| Meaning | Example | Light: back, word | Dark: back, word | Seal | Sign |
|---|---|---|---|---|---|
| draft | Draft | `#ffffff` `#646464` | `#191919` `#acacac` | `#747474` empty | pen |
| asked | To check, In approval | `#fff2a8` `#3d3200` | `#2e2900` `#ffe14a` | the word's colour, empty | arrow |
| back | Changes asked | `#fee8f0` `#c81c60` | `#37172e` `#fc7cc8` | `#e83c80` empty | back |
| yes | Approved | `#e5f3fe` `#0c68b0` | `#0a2743` `#68b4fc` | `#0c94fc` full | tick |
| planned | Ordered | `#f3effe` `#6c24d8` | `#2a1f46` `#b4a0fc` | `#6c54d0` empty | clock |
| partly | Partly delivered | `#ffeed5` `#b84600` | `#321d0b` `#fc9850` | `#f46814` half | none |
| problem | 3 days late, Failed | `#fbebea` `#c4282c` | `#300b14` `#fc8484` | `#e44448` full | mark |
| paused | On hold | `#e6f8fb` `#0e7288` | `#082b35` `#48c8e4` | `#00a0c4` empty | pause |
| done | Delivered, Paid | `#eaf5f0` `#007a48` | `#09251a` `#3cd48c` | `#2ca068` full | tick |

## The seal, ready to use (24 x 24; React Native: the same with react-native-svg)

```js
const SEAL = Array.from({ length: 161 }, (_, i) => {
  const a = (i / 160) * Math.PI * 2, r = 9 + 0.62 * Math.cos(a * 8);
  return `${i ? 'L' : 'M'}${(12 + r * Math.cos(a)).toFixed(2)} ${(12 + r * Math.sin(a)).toFixed(2)}`;
}).join('') + 'z';
const SIGN = { // stroke 1.9, round ends; white on a full seal, else the seal's colour
  pen: 'M9.2 14.8l.5-2.1 4.3-4.3 1.6 1.6-4.3 4.3z', arrow: 'M8.4 12h7M12.8 9.3l2.7 2.7-2.7 2.7',
  back: 'M9 10.4h4a2.3 2.3 0 0 1 0 4.6h-1.6M10.8 8.4l-2 2 2 2', tick: 'M8.6 12.3l2.4 2.3 4.5-4.8',
  clock: 'M12 7.8V12l2.6 1.7', pause: 'M10.2 9.2v5.6M13.8 9.2v5.6', mark: 'M12 7.9v4.8M12 15.6v.1', none: '',
}; // half: draw SEAL once more, filled, cut to the part below y = 11.6
```
