# FQ-1 Design: light and dark theme

**Gate 3 of 4. Status: approved on 2026-12-09.**

## What this file is
This file lists each file we change, what each part must do, and which tests we write. It
shows the shape of the code (names and inputs), not the code itself.

Words used in this file:
- **Function**: a named piece of code that takes input and gives a result.
- **Client component**: a React part that runs in the visitor's browser. It can react to
  clicks.
- **Stub**: a fake object that a test uses in place of a real browser feature.
- **Accessible name**: the text that a screen reader says for a button.
- **Server markup**: the HTML that the server builds before the browser runs any code.

## Choice made in this gate
In file 02, one point was open: how to keep one copy of the theme logic for both the
head script and the tests.

**Decision:** the head script is one block of text (a string) in `lib/theme.ts`. The test
runs that exact text. So the test checks the real code that runs in the browser. There is
only one copy.

## Files

| File | New or changed |
|---|---|
| `lib/theme.ts` | new |
| `lib/theme.test.ts` | new |
| `components/theme-toggle.tsx` | new |
| `app/layout.tsx` | changed |
| `app/globals.css` | changed |

## What each file must do

### `lib/theme.ts`
It exports these items:
- `Theme`: the type for the two allowed values, `"light"` and `"dark"`.
- `THEME_STORAGE_KEY`: the text `"reel-good-theme"`. This is the name of the saved value.
- `THEME_INIT_SCRIPT`: the head script as text. It runs before the first paint. It picks
  the theme in this order: (1) the saved choice, (2) the device preference, (3) light. It
  then sets `data-theme` on the `<html>` tag. It must never fail with an error.
- `nextTheme(current)`: gives the other theme. Light gives dark. Dark gives light.
- `saveTheme(storage, theme)`: saves the choice. It gives `true` if it saved the value. It
  gives `false` if storage is missing or fails. It must never fail with an error.

### `components/theme-toggle.tsx`
- A client component. It shows one button (`<button type="button">`).
- After the page loads, it reads the theme from the `<html>` tag.
- When the visitor clicks, it does three things: it finds the next theme, it sets
  `data-theme`, and it saves the choice.
- The accessible name tells the action: "Switch to dark theme" or "Switch to light theme".
- On desktop, it shows an icon and a text label. On a small screen, it shows only the icon.

### `app/layout.tsx`
- The `<html>` tag gets `suppressHydrationWarning`.
- The `<head>` holds the head script (`THEME_INIT_SCRIPT`).
- The button is the last item inside the `<nav>` (the group of links).

### `app/globals.css`
- All colors become named values on `:root`. A block for `html[data-theme="dark"]` gives
  new values for the dark theme.
- The fixed colors in the header, links, and footer change to named values.
- New styles for the button: a visible focus ring, a touch size of at least 40 pixels, and
  a rule for small screens that hides the label and makes the gap between links smaller.

## Order of events in the main flow
```
Browser reads <head>
  -> head script: read saved choice, else device preference, then set data-theme
Browser paints the page (the colors are right)
React makes the page interactive
  -> the button starts and reads data-theme from <html>
Visitor clicks the button
  -> nextTheme gives the other theme -> data-theme changes -> saveTheme saves it
```

## Tests
The file is `lib/theme.test.ts`. The test tool has no browser, so the tests use stubs for
browser storage and for the device-preference check.

| Test | What it proves |
|---|---|
| Saved "dark", device prefers light | The saved choice wins. |
| Saved "light", device prefers dark | The saved choice wins in both directions. |
| Nothing saved, device prefers dark | The result is dark. The device preference is the default. |
| Nothing saved, device prefers light | The result is light. |
| Saved value is not valid text | The script ignores bad data and uses the device preference. |
| Reading storage gives an error | The page does not break. The script uses the device preference. |
| The device-preference check does not exist | The page does not break. The result is light. |
| `nextTheme` for both values | The button logic is right. |
| `saveTheme` normal case | The right name and value reach storage. |
| `saveTheme` when storage fails or is missing | It gives `false` and does not fail with an error. |

We do not test these with a program. A person checks them by hand: the button, the layout,
the CSS, the focus ring, the screen sizes 375 and 1440 pixels, and the absence of a flash.

## The three decisions we are least sure about
1. **The button on the server.** The server does not know the theme. So the label and the
   icon cannot be right in the first HTML. Plan: the server builds a neutral button. The
   icon comes from CSS that follows `data-theme`. The exact label is set after the page
   loads. Risk: for a short time, a screen reader says a general name. Also, the button
   size must not change when the label arrives. The other choice is to show no button
   until the page loads. Then the button would appear suddenly.
2. **Testing text as code.** To run the head script in a test, we use `new Function`. This
   tests the real script, but it is an unusual method. The lint tool (ESLint) can reject
   it with the rule `no-new-func`. We cannot change the lint settings. If lint fails, we
   add a comment in the new test file that turns the rule off for that line, or we find a
   different method.
3. **The dark colors.** We have not chosen the colors yet. The footer is already dark in
   the light theme. If the dark page has the same color, the footer loses its edge. Plan:
   the dark page gets a slightly different tone, and the footer stays as it is. A person
   must judge this by eye.
