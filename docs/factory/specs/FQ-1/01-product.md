# FQ-1 Product: light and dark theme

**Gate 1 of 4. Status: approved on 2026-12-09.**

## What this file is
This file says what we will build and why. It has no technical detail. The next files
(02, 03, 04) say how we will build it.

Words used in this file:
- **Theme**: the colors of the site. Reel Good has two themes. The light theme has a cream
  background. The dark theme has a dark background.
- **Header**: the bar at the top of each page. It holds the "Reel Good" name and the links.

## The problem
Some people read Reel Good at night, in a dark room. The site is always bright. This hurts
their eyes.

Some people set their phone or computer to a dark theme. The site ignores this setting.

Today the site has no way to change the theme. If we add one, the site must also remember
the choice. If it forgets, the visitor must choose again on each visit.

One more risk: a page can show the wrong theme for a short time while it loads. The
screen flashes bright, then turns dark. This is worse than no theme choice.

## What success looks like
- A new visitor sees the theme that their device uses (light or dark).
- A visitor can change the theme with one button in the header. The button works with a
  mouse, a finger, or the keyboard.
- The site remembers the choice. It is still there after the visitor reloads the page or
  closes the browser.
- The wrong theme never shows, not even for a short time.
- On a phone screen that is 375 pixels wide, the button and the two links ("Discover" and
  "About") fit in the header. The visitor can use all three.
- On a large screen that is 1440 pixels wide, the header looks balanced.
- A keyboard user can see which control is active (this is called "focus").
- The text is easy to read in both themes.

## Announcement (written as if the change is already live)
> **Reel Good now has a dark theme.**
> Use the new button in the header to change between light and dark. At first, we use the
> setting of your device. Choose a theme once, and we remember it. There is no flash.

## Mockups
A mockup is a simple picture of the screen. Open these files in a browser:
- `mockups/header-desktop.html`: the header at 1440 pixels, in light and dark.
- `mockups/header-mobile.html`: the header at 375 pixels, in light and dark.

## What we will NOT do
- We will not add a third choice such as "follow my device". There are two states only:
  light and dark.
- We will not save the choice on a server or in an account. The choice stays on the
  visitor's device.
- We will not add new colors. We will make one dark version of the colors we already have.
- We will not change the movie poster images.
- We will not redesign the movie pages that are already dark. We will only change them if
  the text becomes hard to read.
- We will not add animation when the theme changes.
- We will not add a settings page.

## Decisions you made
1. A visitor cannot go back to "follow my device" after they choose. You accepted this.
2. The button is a small round sun or moon icon. On desktop, it also shows a text label.
   You accepted this.
3. The button is at the right end of the header, after the two links. You accepted this.
