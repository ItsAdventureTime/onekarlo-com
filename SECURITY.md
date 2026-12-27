# Security policy

Only the version that's live at [onekarlo.com](https://onekarlo.com) is supported. It
matches the `main` branch.

## Report a problem

Please don't open a public issue for a security problem.
[Report it privately on GitHub](https://github.com/ItsAdventureTime/onekarlo-com/security/advisories/new)
instead. Other visitors can't see it there. Without a GitHub account, use the contact links at
the end of [the site](https://onekarlo.com/#hello).

Say what you found, how to repeat it, and what someone could do with it. Please leave out
other people's data, and give Juan Karlo a chance to fix it before you share it.

## What's worth reporting

- A way to get the email address without passing the Cloudflare Turnstile check
- A way to run a script on the page, or around the rules in `public/_headers`
- A working key or password in this repository

The page has no accounts, forms or database. It saves one thing in the browser, the choice of
light or dark mode.
