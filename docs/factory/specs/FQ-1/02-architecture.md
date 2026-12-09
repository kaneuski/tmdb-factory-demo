# FQ-1 Architecture: light and dark theme

**Gate 2 of 4. Status: approved on 2026-12-09.**

## What this file is
This file says which parts of the code we change, and how the parts work together. It does
not show the code. File 03 gives more detail.

Words used in this file:
- **Browser storage**: a small place in the visitor's browser where a site can keep a
  value. The value stays after the visitor closes the browser. The code name is
  `localStorage`.
- **Script**: a short piece of code that the browser runs.
- **Server**: the computer that builds the page before it goes to the visitor.
- **First paint**: the moment when the browser first shows the page on the screen.
- **Hydration**: the step when React makes the page interactive in the browser.
- **Load-bearing path**: a file that the factory rules protect. No automatic run may change
  these files. The charter file in the factory docs folder has the list.

## Files that change
There are 5 files. The charter limit is 5.

| File | What changes |
|---|---|
| `app/layout.tsx` | Holds the header and the page frame. We add a short script and the new button. |
| `app/globals.css` | Holds all the colors. We move the colors into named values and add a dark set. |
| `components/theme-toggle.tsx` | New file. The button. |
| `lib/theme.ts` | New file. Holds the theme logic and the script text. |
| `lib/theme.test.ts` | New file. The tests. |

## What we do NOT need
- No new package or dependency.
- No network call.
- No server code.
- No access to TMDB. The new files never read `TMDB_API_KEY`.

## How the theme is stored
- The browser keeps one value in browser storage. The name is `reel-good-theme`. The value
  is `"light"` or `"dark"`.
- The page shows the theme through an attribute on the top `<html>` tag:
  `data-theme="light"` or `data-theme="dark"`.
- The CSS reads this attribute and picks the matching colors.

## What happens, in order
1. The server builds the page. It does not know the theme, so the `<html>` tag has no
   `data-theme` yet.
2. The browser reads the page. A short script in the `<head>` runs before the first paint.
   The script does these steps:
   1. It tries to read the saved choice from browser storage.
   2. If the saved value is `"light"` or `"dark"`, it uses that value.
   3. If not, it asks the browser if the device prefers dark colors.
   4. It sets `data-theme` on the `<html>` tag.
3. The browser paints the page with the right colors. There is no flash.
4. React runs hydration. The button reads the theme from the `<html>` tag. It does not
   read browser storage again, so the button and the page always agree.
5. The visitor clicks the button. The code changes the theme, updates the `<html>` tag,
   and saves the new value in browser storage.
6. If browser storage is blocked (for example, in private browsing), the change still
   works for the current page. The site only does not save it.

## Why we use a script in the page head
We must set the theme before the first paint. There are two ways to do this:
- **A script in the page head.** The script is short and runs fast. The pages stay static
  (the server can build them once and reuse them). We chose this.
- **A cookie that the server reads.** This makes every page build again for each visitor.
  That is a big side effect for a small feature. We did not choose this.

## Which parts the factory protects
None of the 5 files is a load-bearing path. `lib/tmdb.ts` is protected, and we do not
change it. The gate level is `full`.

## What could break
- **A hydration warning.** The head script changes the `<html>` tag before React runs.
  React can show a warning because the tag is different from what the server sent. We add
  the setting `suppressHydrationWarning` to the `<html>` tag. This setting affects only
  that one tag.
- **Fixed colors in the CSS.** The header, the links, and the footer use fixed color values
  such as `#565954`. These must become named values. If not, they look wrong in dark mode.
- **The movie pages.** The hero (the large top part of the home page) and the movie detail
  page are already dark, with white text. They should stay as they are. A person must check
  them.
- **The footer.** The footer is already dark. In dark mode, it could look the same as the
  page. A person must check it.
- **Security rules for scripts.** The site has no such rule today. If someone adds one
  later, the head script will need a special token (a "nonce").
- **Test tools.** The test tool (Vitest) runs without a browser. It only runs files that
  end in `.test.ts`. We have no tool to test React components. So the tests cover the
  logic only. A person checks the button by hand.
- **Other open tabs.** If a visitor changes the theme in one tab, other open tabs do not
  change. We do not fix this in this work.

## How we know it works
This is not a migration of old code, so no old behavior needs a match. We use two checks:
- The new tests for the theme logic.
- A manual check at 375 and 1440 pixels (the `done_when` text in file 04).
