# How the site works

The site is one HTML page. Scripts change the state of what is already there, and never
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
all of them. The built HTML, CSS and JavaScript come to about 26 kB compressed.

**`theme.js` is a separate file.** The content security policy blocks inline scripts, and
the saved theme has to apply before the first paint.

**The lines on scroll need no script.** The brass squares beside the opening steps and
the roles use `position: sticky`, and the line is drawn behind them. The strip under the
menu uses a CSS scroll timeline where the browser has one.

**The email address isn't in the page or the built files.** `startMail` puts it together
after a real click or key press, so programs that collect addresses find nothing.

## Without scripts or motion

With JavaScript off, every section is visible and the controls that need it stay hidden.
With reduced motion on, pictures show their last frame and nothing slides or fades.

## Publishing

`npm run build` writes `dist/`, and Cloudflare serves that folder at the edge. There is no
Worker script, server or database behind it. `public/_headers` sets the security and cache
headers. Paths that don't exist get `404.html`.
