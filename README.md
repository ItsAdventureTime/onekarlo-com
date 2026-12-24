# onekarlo.com

The portfolio of Juan Karlo de Guzman, a full-stack product engineer. Live at
[onekarlo.com](https://onekarlo.com).

It opens with one made-up repair job. As you scroll, four scattered notes join up into
a single record, and the rest of the page follows from that: real projects, how the
work gets done, past roles, and the homelab. Client names stay out of the site and out
of this repository, so every screen on the page is redrawn with made-up data.

It's one static page in HTML, TypeScript and CSS, built with Vite. There is no
framework and nothing is loaded from other sites. All the text is in `index.html`, so
the page still reads properly with JavaScript turned off.

## Run it

You need Node.js 22.

```bash
npm ci
npm run dev
```

Then open <http://localhost:3000>. `npm run build` checks the types and writes the
finished site to `dist/`.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | All the text and markup |
| `src/story.ts` | The opening, where four notes become one record |
| `src/small.ts` | The lot trace, the four AI decisions, the small pictures, the hidden email |
| `src/reveal.ts` | What appears on scroll |
| `src/theme.ts`, `public/theme.js` | Light and dark mode |
| `src/styles/` | Color tokens, layout and components |
| `public/` | Fonts, share image, 404 page and security headers |
| `docs/` | The rules for [design](docs/UI-UX-GUIDE.md) and [writing](docs/CONTENT-GUIDE.md) |

[ARCHITECTURE.md](ARCHITECTURE.md) explains how the page works and why.

## Publishing

Cloudflare builds and publishes every push to `main` as
[Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/).
`wrangler.jsonc` has the settings.

## License

The code is under the [MIT License](LICENSE). The fonts are
[Red Hat](https://github.com/RedHatOfficial/RedHatFont), under the SIL Open Font
License 1.1. Please don't reuse the text about my work as your own.
