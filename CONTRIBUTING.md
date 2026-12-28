# Contributing

This is a personal portfolio, so the words, projects and design are Juan Karlo's own to
change. Reports about anything that's broken are welcome.

## Report a problem

[Open an issue](https://github.com/ItsAdventureTime/onekarlo-com/issues/new/choose) when
something doesn't work, can't be read, or can't be reached with a keyboard or a screen
reader. Say which device and browser you used and where on the page it happened. A
screenshot helps.

Found a security problem? Follow the [security policy](SECURITY.md) instead of opening an
issue.

## Suggest a fix

Small fixes are fine as a pull request: a typo, a broken link, a browser bug. For anything
bigger, open an issue first, so you don't spend time on something that won't fit.

1. Install and start the site with the steps in the [README](README.md#run-it).
2. Read the guide for the part you're changing: [how the site works](ARCHITECTURE.md),
   [UI and UX](docs/UI-UX-GUIDE.md) or [content](docs/CONTENT-GUIDE.md).
3. Run `npm run build`. It checks the types and has to pass.
4. Look at the page on a phone width and a wide window, in light and dark mode, and once with
   only the keyboard.
5. If your change makes a guide wrong, fix the guide in the same pull request.

There are no automated tests. The
[review checklist](docs/UI-UX-GUIDE.md#review-checklist) covers what to look at.

## A few rules

- Text belongs in `index.html`. Scripts change what's already there.
- Colors come from `src/styles/tokens.css`. Blue means still open and brass means settled.
- Browser features come before packages. The site ships without any runtime dependency.
- Never add client names, private details or keys, not even in an example.
- Start a commit message with a verb and say what changed, such as "Fix the menu on small
  phones". Keep that line under 72 characters. If the reason isn't obvious, explain it below.

By sending a pull request, you agree that your code is shared under the
[MIT License](LICENSE).
