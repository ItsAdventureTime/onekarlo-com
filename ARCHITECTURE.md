# How the site works

The site is one HTML page. Scripts change the state of what is already there and never
add the text. One small Worker sits beside it and does a single job: giving out the email
address after a check.

```text
index.html                 all text and markup
├── public/theme.js        before the first paint: controls, saved theme, skipped sections
├── vite.config.ts         puts the styles and theme.js into the built page
└── src/main.ts            starts everything below
    ├── src/story.ts       the opening: job steps and the AI question
    ├── src/reveal.ts      pictures that join up and words that light up when reached
    ├── src/small.ts       lot trace, four AI decisions, payment rule, job match, small
    │                      pictures, sliding panels, menu highlight, top/bottom links, top strip
    ├── src/mail.ts        "Show my email": the check, the address, every error message
    ├── src/theme.ts       light and dark switch
    └── src/styles/
        ├── fonts.css      fonts served from this site
        ├── tokens.css     colors for light and dark
        ├── main.css       base, menu, layout, opening
        └── components.css job record, pictures, projects, method, roles, motion

worker/index.ts            /api/email: checks the visitor with Cloudflare, sends the address
tools/markdown.ts          at build time: turns index.html into index.md for AI agents
```

## Choices

### No framework

The page has a handful of small interactions, and browser APIs cover all of them. The built
HTML, CSS and JavaScript come to about 40 kB compressed, without fonts.

Vite 8 does the building. Astro runs on Vite too, and it would make sense once the site has
several pages, such as one for each project or a blog.

### Colors on older browsers

The source uses `light-dark()` for the two themes. Safari 16.4 to 17.4 doesn't know it, so the
build rewrites those colors in a form it can read. The 404 page isn't rewritten.

### Styles and `theme.js` inside the page

Both have to be there before the first paint. As separate files, they made a phone on a slow
connection wait for a second trip to the server.

- The `first-paint` plugin in `vite.config.ts` puts them into the built HTML. In the source
  they stay in their own files.
- The content security policy blocks inline scripts. The build adds the hash of this one to
  `dist/_headers`, so it's the only one that may run.
- `404.html` still loads `/theme.js` as a file.
- In a test at 1.6 Mbps with a delay of 150 ms, the first screen came about 0.2 seconds
  sooner. At 10 Mbps there was no clear gain.
- An older test on the live site went the other way. After changing this, measure there too.

### The fonts

- Headings use Schibsted Grotesk, and everything else uses Red Hat Text.
- The heading font is trimmed to one weight. Its space between words is set to 0.24 em instead
  of 0.19, because words ran together in small headings.
- Karlo Dots holds the four letters of "dots" in the headline, taken from Doto. It weighs less
  than 1 kB.
- Each family comes in parts. `core` has the characters English text needs.
- `more` and `latin-ext` hold the rest. A browser fetches them only when a page uses one of
  their characters.
- Arial, resized to match, holds the space until the fonts arrive. Linux and Chromebooks use
  its twins there.
- Fonts are cached for a year, so a changed font needs a new file name.
- The license is next to them, in `public/fonts/OFL.txt`.

### Scroll lines without a script

- **Beside the steps and the roles:** the brass squares use `position: sticky`, and the line
  is drawn behind them.
- **The strip under the menu:** a CSS scroll timeline where the browser has one, and a few
  lines of script elsewhere. That script measures the page when its size changes, not on
  every scroll.
- **On phones:** one line for the whole page, `.thread`, placed last in `main`. A second
  timeline moves its square to the end over the last half screen. Without timelines, the
  square stays where it is.

Nothing else is tied to the scroll position. Both timelines change only `transform`, so
scrolling doesn't lay out the page again.

### One class for everything that moves

`reveal.ts` adds `in` to a picture when it comes into view, and removes it once the picture is
below the screen again. The stylesheet holds both states and the timing between them.

- Each picture has one observer at a time, first for coming in and then for leaving.
- A past role, or a note on a phone, gets `met` when the square on the line reaches it. `onLine`
  works that out from where the square really is on the screen, and the job steps use it too.
- Text gets its class once and keeps it.
- The script splits the headings below the opening into words, so the HTML keeps them as plain
  sentences. The first heading is split in the HTML, ready for the first paint.

### Nothing plays where nobody can see it

A quick flick carries dozens of pictures past the screen at once. `skipPassed` in `reveal.ts`
sends their animations straight to the last frame. Headings and paragraphs that went by are
left as they are.

### Nothing pinned on phones

On a wide screen the job record stays beside the steps and changes with each one. On a phone
it took up most of the screen, and the words slid behind it.

Below 860 pixels wide or 600 high, everything is one column. The move is pure CSS, with
`display: contents` and grid rows, so the HTML is the same at every width.

### Sections drawn after the first screen

1. Everything below the opening starts with `content-visibility: auto`, so the browser can skip
   it while the page opens.
2. `src/main.ts` draws one section at a time in spare moments and turns the setting off, so
   nothing changes height while someone scrolls.
3. Until then a section's height is a guess, `--tall` in `src/styles/main.css`. Measure it again
   after changing a lot of text.
4. A link to the middle of the page would land in the wrong place. `theme.js` leaves the setting
   off for links and reloads, and the first click turns it off too.

In seven simulated phone tests, the browser's typical work on opening fell from about 0.9
seconds to 0.6.

### A plain copy for AI agents

Most of the page's code is there for the pictures and the motion. An AI agent only needs the
words, so there is a copy in Markdown, about a quarter of the size.

- **`/index.md`** is made from `index.html` on every build. Nobody has to keep it up to date.
- **`/llms.txt`** is a short guide that says what is where. It is written by hand.
- The page's head and a `Link` header both point to them.
- The copy names the page as the original, so search engines don't list the text twice. For the
  same reason the copy isn't in the sitemap.

Google says its search [doesn't use such files](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
They are for AI assistants and coding agents that follow the
[llms.txt proposal](https://llmstxt.org/).

Chrome's Lighthouse [checks `llms.txt`](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt)
in its agentic browsing category. The same category checks that every control has a name and
that nothing jumps while the page loads.

Some agents ask the home page itself for Markdown. The Worker could answer them, but it would
then have to run on every visit. A
[URL rewrite rule](https://developers.cloudflare.com/rules/transform/) in the Cloudflare
dashboard can do the same without running anything: when the `Accept` header contains
`text/markdown`, `/` becomes `/index.md`. The free plan includes ten such rules. The rule is
optional, and agents find the copy through the links without it.

### Telling search engines about a change

Search engines find changes by coming back, which can take days or weeks.
[IndexNow](https://www.indexnow.org/) lets a site tell them instead. Bing takes part, and
Google doesn't.

1. The date in `public/sitemap.xml` changes when the page's text, links or structured data do.
2. The build copies that date into the page's structured data and into `index.md`.
3. On GitHub, `.github/workflows/tell-search-engines.yml` sees the new date, waits until the
   new version is live, and sends the address to IndexNow.

The text file with the long name in `public/` proves that the notice comes from the owner. It's
meant to be public.

The icon is there as SVG for browsers and as `favicon.ico` for Google, which
[doesn't accept SVG](https://developers.google.com/search/docs/appearance/favicon-in-search)
in its results.

### Counting visits

- Cloudflare Web Analytics adds one script to every page on its way to the visitor. It isn't
  in this repository or in the build.
- `public/_headers` allows its address, `static.cloudflareinsights.com`. The results go to
  `/cdn-cgi/rum` on this site, which the policy already allowed.
- Allow the host and not the file. Cloudflare adds a version to the end of the file's address,
  and a rule for the bare file wouldn't match it.
- An ad blocker or a filtered network can still block the script. That visit isn't counted,
  the browser may note a failed download, and the page works as usual.
- Turn it on or off in the Cloudflare dashboard, under Web Analytics.

### The email address stays on the server

It isn't in the page, the scripts or this repository. Anyone who reads a script can work out
an address that the script puts together, so hiding it there isn't enough.

1. A visitor presses "Show my email". Only then does the page load
   [Turnstile](https://developers.cloudflare.com/turnstile/) from Cloudflare, so everyone
   else downloads nothing extra.
2. Turnstile hands the browser a token, and `src/mail.ts` sends it to `/api/email`.
3. The Worker asks Cloudflare whether the token is real, unused, made on this site and made
   for this button. Only then does it answer with the address.

- Every failure ends in a sentence that says what to do next, and the button works again.
- The answers are never cached.
- The security policy allows scripts and frames from `challenges.cloudflare.com`, and from no
  other outside address.

## Without scripts or motion

With JavaScript off, every section is visible and the controls that need it stay hidden.
With reduced motion on, pictures are already joined up. Colors still change, short fades
remain, and the strip follows the scrolling.

## Publishing

Cloudflare runs the build on every push to `main` and serves `dist/` from its network.
Files are served directly. The Worker script runs for `/api/*` and for addresses that don't
exist, and there is no database.

- `overrides` in `package.json` gives Cloudflare's build tool a safe version of `ws`. Remove it
  once `npm audit` stays clean without it. The package never reaches the site.
- `npm run verify:workers` confirms after a build that the pages, the copy for AI agents and the
  headers file are there.
- `wrangler.jsonc` names the folder to serve and the Worker script, and turns off the
  default `workers.dev` address.
- `public/_headers` sets the security and cache headers.
- `public/404.html` answers any path that doesn't exist.
- `public/sitemap.xml` lists the one page for search engines. Its date changes only when the
  text, links or structured data really do, because Google ignores dates it can't trust.
- `public/llms.txt` is the guide for AI agents. Change it when a section is added or removed.
- `public/robots.txt` points to the sitemap. Cloudflare adds its own rules above it, set in
  the dashboard: search engines and AI answers are welcome, crawlers that train AI models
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
