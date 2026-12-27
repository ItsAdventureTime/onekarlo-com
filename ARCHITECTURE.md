# How the site works

The site is one HTML page. Scripts change the state of what is already there and never
add the text. One small Worker sits beside it and does a single job: giving out the email
address after a check.

```text
index.html                 all text and markup
├── public/theme.js        before the first paint: controls, saved theme, skipped sections
└── src/main.ts            starts everything below
    ├── src/story.ts       the opening: job steps and the AI question
    ├── src/reveal.ts      pictures that join up and words that light up when reached
    ├── src/small.ts       lot trace, four AI decisions, payment rule, job match, small
    │                      pictures, sliding panels, menu highlight, bottom/top link, top strip
    ├── src/mail.ts        "Show my email": the check, the address, every error message
    ├── src/theme.ts       light and dark switch
    └── src/styles/
        ├── fonts.css      fonts served from this site
        ├── tokens.css     colors for light and dark
        ├── main.css       base, menu, layout, opening
        └── components.css job record, pictures, projects, method, roles, motion

worker/index.ts            /api/email: checks the visitor with Cloudflare, sends the address
```

## Choices

**No framework.** The page has a handful of small interactions, and browser APIs cover
all of them. The built HTML, CSS and JavaScript come to about 39 kB compressed, without fonts.

**A separate `theme.js`.** The content security policy blocks inline scripts, and the
saved theme has to apply before the first paint.

**Styles in their own file.** Placing them inside the HTML was tried on the live site and
made the first screen about 0.16 seconds slower on a simulated phone, because the larger
page took longer to arrive.

**Fonts in three parts.** Each font has a `core` file with the characters English text
needs. The `more` and `latin-ext` files hold the rest, and a browser fetches them only
when a page uses one of their characters. Arial, resized to match, holds the space until
the fonts arrive. Their license is next to them, in `public/fonts/OFL.txt`. Fonts are cached for a year, so a changed font needs a new file name.

**Scroll lines without a script.** The brass squares beside the opening steps and the
roles use `position: sticky`, and the line is drawn behind them. The strip under the menu
uses a CSS scroll timeline where the browser has one, and a few lines of script elsewhere.
Phones get one line for the whole page instead, `.thread`, placed last in `main`. A second
scroll timeline moves its square to the end over the last half screen. Browsers without
timelines leave the square where it is. Nothing else is tied to the scroll position. Both
timelines change only `transform`, so scrolling doesn't lay out the page again. The fallback
script measures the page when its size changes, not on every scroll.

**One class for everything that moves.** `reveal.ts` adds `in` to a picture when it comes
into view, and removes it once the picture is below the screen again. Each picture has one
observer at a time, first for coming in and then for leaving. A past role, or a note
on a phone, gets `met` when the line reaches it. Text gets its class once and keeps it. The stylesheet holds both states and the timing between them. The
headings below the opening are split into words by the script, so the HTML keeps them as
plain sentences. The first heading is split in the HTML, because it has to be ready for the
first paint.

**Nothing plays where nobody can see it.** A quick flick or a jump to the bottom carries dozens
of pictures past the screen at once. `skipPassed` in `reveal.ts` sends their animations straight
to the last frame, and headings and paragraphs that went by are left as they are.

**Nothing pinned on phones.** On a wide screen the job record stays beside the steps and
changes with each one. A phone has no room for that: the record took up most of the screen
and the words slid behind it. Below 860 pixels wide or 600 high, everything is one column,
and the record fills in when the visitor reaches it. The move is pure CSS, with `display:
contents` and grid rows, so the HTML is the same at every width.

**Sections drawn after the first screen.** Everything below the opening starts with
`content-visibility: auto`, so the browser can skip it while the page opens. `src/main.ts`
then draws one section at a time in spare moments and turns the setting off. That way
nothing changes height while someone scrolls. Until a section is drawn, its height is a
guess. A link to the middle of the page would land in the wrong place, so `theme.js` leaves
the setting off for links and reloads, and the first click turns it off too. In seven
simulated phone tests, the browser's typical work on opening fell from about 0.9 seconds
to 0.6.

**The email address stays on the server.** It isn't in the page, the scripts or this
repository. Anyone who reads a script can work out an address that the script puts together,
so hiding it there isn't enough.

1. A visitor presses "Show my email". Only then does the page load
   [Turnstile](https://developers.cloudflare.com/turnstile/) from Cloudflare, so everyone
   else downloads nothing extra.
2. Turnstile hands the browser a token, and `src/mail.ts` sends it to `/api/email`.
3. The Worker asks Cloudflare whether the token is real, unused, made on this site and made
   for this button. Only then does it answer with the address.

Every failure ends in a sentence that says what to do next, and the button works again.
The answers are never cached. The security policy allows scripts and frames from
`challenges.cloudflare.com`, and from no other outside address.

**One start-up file is kept for a day.** `theme.js` has to run before the first paint, and it
used to be checked with the server on every visit. A returning visitor now has everything
the page needs to draw itself, apart from the HTML.

## Without scripts or motion

With JavaScript off, every section is visible and the controls that need it stay hidden.
With reduced motion on, pictures are already joined up. Colors still change, short fades
remain, and the strip follows the scrolling.

## Publishing

Cloudflare runs the build on every push to `main` and serves `dist/` from its network.
Files are served directly. The Worker script runs for `/api/*` and for addresses that don't
exist, and there is no database.

- `wrangler.jsonc` names the folder to serve and the Worker script, and turns off the
  default `workers.dev` address.
- `public/_headers` sets the security and cache headers.
- `public/404.html` answers any path that doesn't exist.
- `public/sitemap.xml` lists the one page for search engines. Its date changes only when the
  page's text or layout really does, because Google ignores dates it can't trust.
- `public/robots.txt` points to the sitemap. Cloudflare adds its own rules above it, set in
  the dashboard: search engines and AI search are welcome, crawlers that train AI models
  are not.

### Turning on the email check

The email button needs three secrets. Without them it says the email isn't available and
points to LinkedIn, and the rest of the site works as usual.

1. In the Cloudflare dashboard, open Turnstile and add a widget for `onekarlo.com` in
   Managed mode. It gives you a site key and a secret key.
2. Open the Worker, then Settings, then Variables and Secrets near the top. The list with
   almost the same name under Build never reaches the site. Add these with the type
   Secret, and deploy:

| Name | Value |
| --- | --- |
| `TURNSTILE_SITE_KEY` | The widget's site key |
| `TURNSTILE_SECRET_KEY` | The widget's secret key |
| `CONTACT_EMAIL` | The address to show |

The site key isn't confidential. Stored as a secret, it survives every later deploy along
with the other two.
