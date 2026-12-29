# ui-craft

A set of Claude Code skills, rules and small tools that stop Claude from building screens that look machine-made.

You ask for a screen. Claude loads the rules that fit, shows you at least three clickable designs, waits for your choice, builds the one you picked, and measures the result before it says "done".

## Install

```bash
git clone https://github.com/snlt11/ui-craft.git
cd ui-craft
./install.sh
```

It copies everything into `~/.claude`. A file of yours that differs is first moved to `~/.claude/ui-craft-backup/`. Your `CLAUDE.md` and `settings.json` are never touched. Works on macOS and Linux.

The browser tools need Node and a Chromium once: `npx -y playwright install chromium`.

## Use

Just ask for a screen. Or start it yourself:

| Type | What happens |
|---|---|
| `/ui-demos checkout page for my shop` | three different HTML demos to click through |
| `/ui-demos b` | your choice; Claude may build it now |
| `/ui-demos b with the menu of a` | one more demo, mixed |
| `/ui-craft review this screen` | the rules that fit, applied to a screen you have |
| "build it like this" with a link or picture | `taste-pro` measures the style first |

## What is inside

**Skills**

- `ui-craft` picks the rules and guides a task needs, never all of them.
- `ui-craft/taste-pro` learns a style from a website, picture or video: colours, type, spacing, and how it moves.
- `motion-craft` decides whether something should move at all, how long, and how it stops.
- `ui-demos` makes the designs you choose from.

**Rules** in `standards/`: one main file, `unslop-ui.md`, and 18 short topic files in `standards/ui/` (forms, lists, status, phone, dashboard, words and more).

**Tools** in `bin/`

| Tool | What it does |
|---|---|
| `ui-rules look forms` | prints the rules of a topic |
| `ui-consistent page.html "open: click #menu"` | opens a page in every state and finds things that jump, edges 1 to 3 px apart, cut text |
| `ui-smell src/` | searches code for gradients, spaced capitals, "Oops", "Submit", huge z-index |
| `ui-demos` | records which design you chose |
| `ui-skill-hook` | optional hook, see below |

The tools read and report. None of them changes your code or sends anything away.

## The optional hook

Rules can be forgotten in a long chat. The hook refuses UI edits until the rules are loaded, and refuses a new screen until you have chosen a demo. Small repairs pass. Add this to `~/.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "Write|Edit|Bash", "hooks": [{ "type": "command", "command": "~/.claude/bin/ui-skill-hook", "timeout": 5 }] }
    ],
    "PostToolUse": [
      { "matcher": "Skill", "hooks": [{ "type": "command", "command": "~/.claude/bin/ui-skill-hook", "timeout": 5 }] }
    ]
  }
}
```

"Just build it" still works: Claude opens the lock and tells you. The lock helps Claude remember; it is not a security feature.

## Make it yours

These rules are one person's taste: calm screens, one accent colour, few words, coloured status tags. "I" and "me" in them mean you. Change what you don't like in `~/.claude/standards/ui/`. Your own words and your project's design always win over a rule.

## Credits

- `skills/ui-craft/taste-pro/`: `measure.mjs`, `canvas/` and most of `taste-pro.md` come from [extract-taste](https://github.com/ibelick/skills) by Julien Thibeaut, MIT. Its licence is in that folder. The idea of measuring movement comes from [taste-pro](https://github.com/thenewbinary/taste-pro), MIT; the code for it here is new.
- The UI guides that `ui-craft` picks from are [Skills](https://github.com/batuhankarasakal/Skills) by Batuhan Karasakal, MIT. They are not copied here; `install.sh` downloads them from the author.
- Ideas for `motion-craft` are listed in its `SOURCE.txt`.
- Many rules were learned by studying design posts and videos, among them the "How to unslop your UI" series by gokhan ([@gkurttech](https://x.com/gkurttech)) and the [checklist by una](https://gist.github.com/una/0d38779ee4957903d0f20098c2126cd2) based on it. The wording here is new.
- For a new look, Claude also uses the `frontend-design` plugin by Anthropic when it is installed.

## Licence

MIT, see `LICENSE`. The files by Julien Thibeaut keep their own MIT licence.
