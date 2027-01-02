# Prompt for the next website

The rules that worked on this site, rewritten so they fit any website. Fill in the first
part, then paste the whole block into a new coding chat, or save it as `AGENTS.md` in the new
project.

Delete any line that doesn't apply. Coding agents do worse with requirements they don't need.

```text
# Website brief

## This project
- What the site is for:
- Who visits, and what they're worried about:
- The one thing a visitor should do:
- True facts, examples and files to use:
- What must never appear:
- Looks I like and dislike:
- Stack, hosting, and commands to build and test:

If a missing answer would change the result, ask me everything at once before you build.
Otherwise choose a sensible default and tell me.

## How to work
1. Read the project first and reuse what's there.
2. Check current official docs before relying on a library, browser feature or limit.
3. For a big visual choice, show me 2 to 4 clearly different options as pictures. Put your
   recommendation first and say why.
4. Look at real screenshots of your work, fix what's wrong, then look again.
5. Ask before you publish, delete, spend money, send data out or add a dependency.
6. Finish with what changed, what you tested and what you didn't.

## First screen
- Answer in this order: who or what this is, what problem it solves, what to do next.
- Use the visitor's own questions, three at most, one per line.
- One main button, visible without scrolling at 1366x680 and 360x800.
- Give the opening the whole first screen on desktop. Show that the page continues with a
  scroll cue or a line that runs off the edge, not by squeezing in the next heading.
- On phones, start the title right under the menu. No gap that grows with the screen.

## Words
- Write like a person talking across a table: natural, encouraging, specific.
- Most visitors only scan. The headings and bold words alone must tell the story.
- One sentence and one idea per paragraph, 18 words at most. Say each idea once.
- Start headings with the words that matter. Bold one short phrase per paragraph at most.
- Put rules and extra detail in lists that open on request.
- Start with the visitor's problem. Technology comes second.
- Convince with details, not adjectives. No slogans or buzzwords.
- Never invent results, numbers, quotes, clients or experience. Label made-up examples.
- Keep client names, places, private paths and keys out of the site, code and commits.

## Design
- Find one idea that belongs to this subject and let it drive layout, pictures and motion.
  If the design would suit any other company with a new logo, start again.
- Give each accent color one meaning and keep it everywhere. Never rely on color alone.
- Show how things work with small, real-looking pictures instead of icons or stock photos.
- Avoid the usual AI look: purple gradients, three equal cards, glass panels, emoji icons,
  tiny uppercase labels, fake stats.
- Leave more space between sections than inside them. Keep lines near 65 characters.
- Design light and dark mode separately. Both must be easy to read and clearly different.

## Phones
- Plan the phone layout by itself, with one idea per screen. Don't shrink the desktop one.
- Nothing may cover text. Pin something only where there's room beside the words.
- No sideways scrolling at 320 pixels. Touch targets are at least 44 by 44 pixels.

## Motion
- Move something only to show a cause, a change or a connection.
- Make it noticeable at normal scrolling speed, mostly 0.2 to 0.7 seconds. No endless loops.
- Never take over scrolling. Text never fades or moves away while someone can still read it.
- Give each kind of move one name and one length, and use it everywhere.
- Animate transform and opacity. Respect prefers-reduced-motion.
- Nothing plays off screen, and no script measures the page while someone scrolls.

## Build
- Use the simplest stack that works, and browser features before libraries.
- The content must be readable without JavaScript.
- Meet WCAG 2.2 AA: contrast of 4.5:1 for text and 3:1 for large text and controls, full
  keyboard use, and visible focus that a sticky bar never hides.
- Aim for LCP under 2.5 s, INP under 200 ms and CLS under 0.1 on phones.
- Keep the email address on the server. Show it only after a bot check that the server
  confirms, and load that check only when someone presses the button.
- On a long page, put one arrow in the lower right corner. It leads down to the end, then
  turns over and leads back to the top. It stays turned until the visitor is there.
- Show the LinkedIn and GitHub logos exactly as their brand pages ask, with a version for
  light mode and one for dark mode.
- Pick a heading font of normal width that suits me, and show me a few on the real page first.
  Skip the ones every new site uses.
- Host fonts yourself, trimmed, as WOFF2, with a stand-in of the same size. Rename a font you
  changed if its license asks for that.
- Put the styles for the first screen into the page itself. Give images a size. No third-party scripts unless
  I ask.
- Include a title, description, share picture, icon, 404 page and security headers.
- Give the repository a README, a license, and the license of every font or asset it ships.
- Add a sitemap with honest dates, and a `robots.txt` that points to it. Ask me which AI
  crawlers may read the site.
- Tell search engines about changes through IndexNow, once the new version is live.
- Add the icon as ICO or PNG too, because Google doesn't show SVG icons in its results.
- Make a Markdown copy of each page during the build, and list the copies in `llms.txt`. Point
  each copy back to its page as the original.

## Done when
- The build passes and the console is clean.
- You've checked 320, 390, 768, 1366x680 and 1440 pixels, plus a phone held sideways.
- Both themes, keyboard use and reduced motion work, and the page reads without JavaScript.
- You've scrolled the whole page down and back up on a phone size, slowly and fast.
- You've read only the headings and bold words, and they still make sense.
- You've read all the text aloud and split anything that looks like a wall.
- You've told me what still needs a real phone or Safari.
```

## Where the rules come from

- **Length of the prompt:** a [study of AGENTS.md files](https://arxiv.org/abs/2602.11988)
  found that they often raise cost without better results, and recommends only minimal
  requirements. Anthropic's guide to
  [context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
  also asks for the smallest set of useful instructions.
- **Reading:** Nielsen Norman Group on
  [how people read online](https://www.nngroup.com/articles/how-people-read-online/) and
  [scanning by headings](https://www.nngroup.com/articles/layer-cake-pattern-scanning/), and
  GOV.UK on [clear language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/).
- **Accessibility:** [WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/).
  Its minimum touch target is 24 pixels, and 44 is easier to hit.
- **Speed:** Google's [Core Web Vitals](https://web.dev/articles/vitals).
- **Everything else:** what went wrong and got fixed while building this site.
