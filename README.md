# onekarlo.com

The portfolio of Juan Karlo de Guzman, a full-stack product engineer who connects the dots,
then builds what's missing.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="docs/images/home-light.png">
  <img src="docs/images/home-light.png" width="800" alt="The top of the site: the headline “I connect the dots, then build what’s missing.” beside four scattered notes about one leaking tap">
</picture>

**See it live at [onekarlo.com](https://onekarlo.com).**

It opens with one made-up repair job. As you scroll, four scattered notes join up into a
single record.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/record-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="docs/images/record-light.png">
  <img src="docs/images/record-light.png" width="800" alt="The four notes joined into one job record. AI asks if travel time is missing, with the buttons “Add it” and “Leave it out”">
</picture>

The rest of the page follows from that:

- real projects, redrawn with made-up data because client records stay private, and two live
  demos to try;
- [Delegate Ops](https://delegateops.business), Juan Karlo's own business, for anyone who wants
  an app of their own;
- how the work gets done, and who decides what;
- past roles, the homelab and a personal project that is still on hold.

## What it's made of

- **One static page** in HTML, TypeScript and CSS, built with Vite 8. There is no framework and
  no runtime dependency, and it comes to about 40 kB compressed, without fonts.
- **Quick to show.** The styles are part of the page, so the first screen needs nothing else.
- **Text first.** All the words are in `index.html`, so the page still reads properly with
  JavaScript turned off.
- **Easy to scan.** One sentence per paragraph. The headings and bold words tell the story.
- **Motion that follows the reader.** Browser features do the scrolling lines, and pictures
  play only when someone can see them. The same kind of move always takes the same time, and
  reduced motion is respected.
- **Two themes**, light and dark, with accessibility measured against WCAG 2.2 level AA.
- **An email address bots can't read.** A small Cloudflare Worker sends it after a Turnstile
  check, which loads only when someone asks for the address.
- **One script from outside.** Cloudflare Web Analytics counts visits and measures speed.
  Cloudflare says it uses no cookies and doesn't follow people from site to site.
- **A plain copy for AI agents.** Every build writes the page's text to
  [`index.md`](https://onekarlo.com/index.md), and
  [`llms.txt`](https://onekarlo.com/llms.txt) says where to find it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/phone-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="docs/images/phone-light.png">
  <img src="docs/images/phone-light.png" width="800" alt="Three phone screens of the site: the opening, the job record, and a workshop board where a white van waits for a battery">
</picture>

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm ci
npm run dev
```

Then open <http://localhost:3000>. The email button needs the Worker, so it shows an error
message there and works only on the live site.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads it when a file changes |
| `npm run build` | Checks the types and writes the finished site to `dist/` |
| `npm run preview` | Shows the finished site from `dist/` |

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | All the text and markup |
| `src/main.ts` | Starts the scripts below, and draws the later sections in spare moments |
| `src/story.ts` | The opening, where four notes become one record |
| `src/reveal.ts` | Pictures that join up, and words that light up, when you reach them |
| `src/small.ts` | The lot trace, the four AI decisions, the job match, the small pictures, the panels that slide open, the arrow in the corner |
| `src/mail.ts`, `worker/index.ts` | The email button, and the check that has to pass before the address is sent |
| `src/theme.ts`, `public/theme.js` | The light and dark versions |
| `src/styles/` | Color tokens, fonts, layout and components |
| `tools/markdown.ts` | Makes `index.md`, the plain copy of the page for AI agents |
| `public/` | Fonts, share image, sitemap, `llms.txt`, 404 page and security headers |
| `docs/images/` | The screenshots on this page, in light and dark |
| `wrangler.jsonc` | The Cloudflare settings |
| `.github/workflows/` | Tells Bing and other search engines when the page has changed |

## Guides

- [How the site works](ARCHITECTURE.md), and why it's built this way
- [UI and UX guide](docs/UI-UX-GUIDE.md): layout, color, motion and interaction
- [Content guide](docs/CONTENT-GUIDE.md): what the words may say, and how
- [Prompt for the next website](docs/WEBSITE-PROMPT.md): the same lessons, ready to paste into a coding chat

## Publishing

Cloudflare builds and publishes every push to `main` as
[Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/).
The "Workers Builds" check on each commit shows whether that worked. The email button also
needs [three secrets](ARCHITECTURE.md#turning-on-the-email-check) in the Cloudflare dashboard.

## Help and contact

Found a mistake, or something that doesn't work with your browser or screen reader?
[Open an issue](https://github.com/ItsAdventureTime/onekarlo-com/issues/new/choose), or read
[how to contribute](CONTRIBUTING.md) first if you'd like to fix it yourself. Security problems
have [their own page](SECURITY.md). For anything else, the contact links are at the end of
[the site](https://onekarlo.com/#hello).

## License

The code is under the [MIT License](LICENSE). The fonts come from
[Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk),
[Red Hat](https://github.com/RedHatOfficial/RedHatFont) and
[Doto](https://github.com/oliverlalan/Doto), under the
[SIL Open Font License 1.1](public/fonts/OFL.txt). The LinkedIn and GitHub logos belong to
their owners, and these licenses don't cover them. Please don't reuse the text about Juan
Karlo's work as your own.
