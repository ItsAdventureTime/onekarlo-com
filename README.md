# onekarlo.com

The portfolio of Juan Karlo de Guzman, a full-stack product engineer who connects the dots,
then builds what's missing.
Live at [onekarlo.com](https://onekarlo.com).

It opens with one made-up repair job. As you scroll, four scattered notes join up into a
single record, and the rest of the page follows from that: real projects, how the work gets
done, past roles, the homelab and a personal project that is still on hold. Client names
stay off the site, so every screen on the page is redrawn with made-up data.

It's one static page in HTML, TypeScript and CSS, built with Vite. There is no
framework, and nothing loads from other sites until someone asks for the email address.
All the text is in `index.html`, so the page still reads properly with JavaScript turned
off.

## Run it

You need Node.js 22 or newer.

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
| `src/small.ts` | The lot trace, the four AI decisions, the job match, the small pictures, the panels that slide open, the bottom and top link |
| `src/mail.ts`, `worker/index.ts` | The email button, and the check that has to pass before the address is sent |
| `src/reveal.ts` | Pictures that join up, and words that light up, when you reach them |
| `src/theme.ts`, `public/theme.js` | The light and dark versions |
| `src/styles/` | Color tokens, layout and components |
| `public/` | Fonts, share image, sitemap, 404 page and security headers |

## Guides

- [How the site works](ARCHITECTURE.md), and why it's built this way
- [UI and UX guide](docs/UI-UX-GUIDE.md): layout, color, motion and interaction
- [Content guide](docs/CONTENT-GUIDE.md): what the words may say, and how
- [Prompt for the next website](docs/WEBSITE-PROMPT.md): the same lessons, ready to paste into a coding chat

## Publishing

Cloudflare builds and publishes every push to `main` as
[Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/).
The "Workers Builds" check on each commit shows whether that worked.
`wrangler.jsonc` has the settings. The email button also needs
[three secrets](ARCHITECTURE.md#turning-on-the-email-check) in the Cloudflare dashboard.

## Questions

Found a mistake, or something that doesn't work with your browser or screen reader?
[Open an issue](https://github.com/ItsAdventureTime/onekarlo-com/issues). For anything
else, the contact links are at the end of [the site](https://onekarlo.com/#hello).

## License

The code is under the [MIT License](LICENSE). The fonts are
[Red Hat](https://github.com/RedHatOfficial/RedHatFont), under the SIL Open Font
License 1.1. Please don't reuse the text about Juan Karlo's work as your own.
