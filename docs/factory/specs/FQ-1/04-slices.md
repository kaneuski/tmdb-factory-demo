# FQ-1 Slices: light and dark theme

**Gate 4 of 4. Status: waiting for your approval.**

## What this file is
A slice is a small part of the work that we can build, test, and review on its own. This
file splits FQ-1 into two slices. Each slice becomes one GitHub issue.

Words used in this file:
- **Tracer bullet**: the first slice. It is a thin path that works from end to end. It
  proves that the plan is sound before we build the rest.
- **`done_when`**: the sentence that says when a slice is finished. The factory checks it.
- **Gate run**: the automatic checks (tests, types, lint, build). The command is
  `gates.sh full`. The result must say `GREEN`.
- **Handoff comment**: a comment on the GitHub issue with a fixed format. The unattended
  part of the factory reads it to know what to build.

Both slices follow the approved files 01, 02, and 03. Neither slice changes a protected
(load-bearing) file. The gate level is `full`. Each slice uses 5 files or fewer.

## Slice 0: the site follows the device theme (the tracer bullet)

**What it does.** A visitor with a dark device sees a dark site, with no flash. It has no
button yet. The code for a saved choice is already in the head script, and the tests check
it with stubs. But nothing can save a choice until slice 1.

**Files (4).**
- `lib/theme.ts` (new). It exports only `Theme`, `THEME_STORAGE_KEY`, and
  `THEME_INIT_SCRIPT`. The functions `nextTheme` and `saveTheme` wait for slice 1. Nothing
  uses them in slice 0, so we do not add them yet.
- `lib/theme.test.ts` (new).
- `app/layout.tsx`: add `suppressHydrationWarning` and the head script.
- `app/globals.css`: move all colors into named values. Add the dark set. This includes
  the fixed colors in the header, links, and footer.

**Tests (7).** They check only the head script:
1. Saved dark, device prefers light: the result is dark.
2. Saved light, device prefers dark: the result is light.
3. Nothing saved, device prefers dark: the result is dark.
4. Nothing saved, device prefers light: the result is light.
5. Saved value is not valid: the script uses the device preference.
6. Reading storage gives an error: the script does not fail.
7. No device-preference check exists: the result is light.

**`done_when`.** The file `lib/theme.test.ts` checks the theme choice (a saved choice wins,
then the device preference, and the safe results for errors). The gate run (`gates.sh
full`) says `GREEN`. A person sets a device to dark and confirms that the pages load dark
with no flash. The same person confirms that the text is easy to read in both themes at
375 and 1440 pixels.

**Confidence: medium.** Two risks: the test method may need a lint comment (design decision
2), and the dark colors need a human eye (design decision 3).

## Slice 1: the button (choose a theme and keep it)

**What it does.** It adds the button that changes the theme and saves the choice.

**Files (5).**
- `components/theme-toggle.tsx` (new): the button.
- `lib/theme-toggle.test.ts` (new): the tests.
- `lib/theme.ts`: add `nextTheme` and `saveTheme`.
- `app/layout.tsx`: put the button last in the `<nav>`.
- `app/globals.css`: add the button styles, the focus ring, the 40-pixel touch size, and
  the rule for small screens.

**Tests (4).** They are in a new file:
1. `nextTheme` changes light to dark and dark to light.
2. `saveTheme` writes the right name and value.
3. `saveTheme` gives `false` when saving fails.
4. `saveTheme` gives `false` when storage is missing.

**`done_when`.** The file `lib/theme-toggle.test.ts` checks the theme change and the saving.
The gate run (`gates.sh full`) says `GREEN`. A person confirms the button at 375 and 1440
pixels. Both links must work. The focus ring must show. The keyboard must work. The choice
must stay after a reload. The wrong theme must never flash.

**Confidence: medium.** The risk is the server-built button (design decision 1).

**A person must read this change.** The button and the CSS have no automatic test.

## What happens if you approve
| Issue | Label after approval | Note |
|---|---|---|
| #1, renamed "FQ-1 slice 0: follow the device theme" | `factory:ready-to-implement` | It replaces `factory:ready-to-spec`. We update the handoff comment. |
| New issue "FQ-1 slice 1: theme toggle button" | `factory:wait-to-implement` | It waits for slice 0. It moves to `factory:ready-to-implement` after a person accepts slice 0. |

Each issue gets a handoff comment with the `done_when`, the files, the gate level (`full`),
and the confidence. I also write a run record for this spec work in `.factory-runs/`.

Until you approve, I change nothing on GitHub.
