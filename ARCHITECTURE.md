# How the site works

The site is one HTML page. Scripts change the state of what is already there and never
add the text.

```text
index.html                 all text and markup
├── public/theme.js        before the first paint: controls, saved theme, skipped sections
└── src/main.ts            starts everything below
    ├── src/story.ts       the opening: job steps and the AI question
    ├── src/reveal.ts      pictures that join up and words that light up when reached
    ├── src/small.ts       lot trace, four AI decisions, payment rule, job match, small
    │                      pictures, sliding panels, hidden email, menu highlight, top strip
    ├── src/theme.ts       light and dark switch
    └── src/styles/
        ├── fonts.css      fonts served from this site
        ├── tokens.css     colors for light and dark
        ├── main.css       base, menu, layout, opening
        └── components.css job record, pictures, projects, method, roles, motion
```

## Choices

**No framework.** The page has a handful of small interactions, and browser APIs cover
all of them. The built HTML, CSS and JavaScript come to about 36 kB compressed.

**A separate `theme.js`.** The content security policy blocks inline scripts, and the
saved theme has to apply before the first paint.

**Styles in their own file.** Placing them inside the HTML was tried on the live site and
made the first screen about 0.16 seconds slower on a simulated phone, because the larger
page took longer to arrive.

**Fonts in three parts.** Each font has a `core` file with the characters English text
needs. The `more` and `latin-ext` files hold the rest, and a browser fetches them only
when a page uses one of their characters. Arial, resized to match, holds the space until
the fonts arrive. Fonts are cached for a year, so a changed font needs a new file name.

**Scroll lines without a script.** The brass squares beside the opening steps and the
roles use `position: sticky`, and the line is drawn behind them. The strip under the menu
uses a CSS scroll timeline where the browser has one, and a few lines of script elsewhere.
Phones get one line for the whole page instead, `.thread`, placed last in `main`. A second
scroll timeline moves its square to the end over the last half screen. Browsers without
timelines leave the square where it is. Nothing else is tied to the scroll position.

**One class for everything that moves.** `reveal.ts` adds `in` to a picture when it comes
into view, and removes it once the picture is below the screen again. A past role, or a note
on a phone, gets `met` when the line reaches it. Text gets its class once and keeps it. The stylesheet holds both states and the timing between them. The
headings below the opening are split into words by the script, so the HTML keeps them as
plain sentences. The first heading is split in the HTML, because it has to be ready for the
first paint.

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

**No email address in the page or the built files.** `startMail` puts it together after a
real click or key press, so programs that collect addresses don't find it.

## Without scripts or motion

With JavaScript off, every section is visible and the controls that need it stay hidden.
With reduced motion on, pictures are already joined up. Colors still change, short fades
remain, and the strip follows the scrolling.

## Publishing

Cloudflare runs the build on every push to `main` and serves `dist/` from its network.
There is no Worker script, server or database behind the page.

- `wrangler.jsonc` names the folder to serve and turns off the default `workers.dev`
  address.
- `public/_headers` sets the security and cache headers.
- `public/404.html` answers any path that doesn't exist.
