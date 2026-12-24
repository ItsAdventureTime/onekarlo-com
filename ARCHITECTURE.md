# How the site works

The site is one HTML page. Scripts change the state of what is already there and never
add the text.

```text
index.html                 all text and markup
├── public/theme.js        runs before the first paint: script controls, saved theme
└── src/main.ts            starts everything below
    ├── src/story.ts       the opening: job steps and the AI question
    ├── src/reveal.ts      sections and pictures that appear on scroll
    ├── src/small.ts       lot trace, four AI decisions, payment rule, small pictures,
    │                      hidden email, menu highlight
    ├── src/theme.ts       light and dark switch
    └── src/styles/
        ├── fonts.css      fonts served from this site
        ├── tokens.css     colors for light and dark
        ├── main.css       base, menu, layout, opening
        └── components.css job record, pictures, projects, method, roles
```

## Choices

**No framework.** The page has a handful of small interactions, and browser APIs cover
all of them. The built HTML, CSS and JavaScript come to about 27 kB compressed.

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
uses a CSS scroll timeline where the browser has one.

**No email address in the page or the built files.** `startMail` puts it together after a
real click or key press, so programs that collect addresses don't find it.

## Without scripts or motion

With JavaScript off, every section is visible and the controls that need it stay hidden.
With reduced motion on, pictures show their last frame and nothing slides or fades.

## Publishing

Cloudflare runs the build on every push to `main` and serves `dist/` from its network.
There is no Worker script, server or database behind the page.

- `wrangler.jsonc` names the folder to serve and turns off the default `workers.dev`
  address.
- `public/_headers` sets the security and cache headers.
- `public/404.html` answers any path that doesn't exist.
