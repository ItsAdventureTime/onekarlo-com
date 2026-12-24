# UI and UX guide

The rules for layout, color, motion and interaction. For the words, see the
[content guide](CONTENT-GUIDE.md).

## Layout

- The page is one guided read from top to bottom: a sample job, the real systems, how
  the work gets done, past roles, the homelab and contact.
- The first screen must not look finished. The opening text stops short of the fold, so
  the dotted line, its label and the next heading are already in view. On phones the
  title of the scattered notes does that job.
- Pin the job record only where it fits beside the steps, from 860 pixels wide and 600
  high. On phones nothing is pinned except the thin progress strip, so no picture can
  cover the words. The menu bar is pinned from 720 pixels wide and 600 high.
- Each section is a full-width band with one idea. Navy bands open and close the page.
- Only the sample job sits in a window. Pictures elsewhere use a plain panel.
- A project puts the text on one side and the picture on the other, and the sides swap
  from one project to the next. Never leave a heading alone beside an empty column.
- The lot trace runs from top to bottom at every width. On phones, the stage names sit in
  the gaps beside the line.
- Every project and each of the five systems has a line that starts "You'd want this if".
  The questions at the top of the work section jump to the matching project.
- Keep paragraphs near 65 characters per line.
- Collapse columns before text or controls become cramped.
- Leave more space between sections than between items in one section.

## Color

Tokens live in `src/styles/tokens.css`. Both themes are navy:

- **Light** has bright navy bands with deep navy between them.
- **Dark** is close to black, with bands and panels just light enough to stand apart.

A visitor should be able to tell them apart at a glance. Blue and brass keep their
meaning in both, and they are slightly calmer in dark so they don't glare.

| Color | What it means | How to draw it |
| --- | --- | --- |
| Blue | Still open: a visitor's question, a loose note, a missing part, a cost over plan, an AI suggestion waiting for a person | Dots or dashes where the shape allows |
| Brass | Settled and joined up | Solid, and always on navy |

- When something gets settled, its blue turns brass. A short key explains this in the
  opening and again beside the five systems.
- In the picture of how AI is used, the dotted blue arches are AI models at work and the
  solid brass line is Juan Karlo deciding. Every arch comes back down to that line.
- The brighter navy fills the opening, the method and the contact bands. The deeper navy
  carries the rest, and picture panels sit one step above it.
- Brass never sits on white. Print is the one place with a white background, and its
  colors are at the end of `tokens.css`.
- Give every button its own background, or `none`. Otherwise the browser picks a gray.
- A color change also goes into `public/404.html`, the two `theme-color` tags in
  `index.html`, `src/theme.ts` and the share image.
- The main button is brass where it is the next step along the line. The keyboard focus
  ring outside the brighter navy bands is the one other use of blue.
- Don't use brass or blue as decoration, and never let color carry meaning alone.

## Interaction

- Use real buttons and links for actions.
- Keep `aria-pressed` accurate on the lot and payment rule buttons.
- In the four AI decisions, a poor choice explains itself and stays put. Only a sound one
  moves on, and focus goes to the next heading. The last decision counts only after the
  visitor has seen a payment go through.
- Keep the job steps as ordinary text that reads in order. The live region announces
  only the cost line when it changes.
- The email address is never in the HTML, or in readable form in a script. `startMail` in
  `src/small.ts` puts it together after a real click or key press. Without JavaScript,
  visitors still have the LinkedIn link.

## Accessibility

The baseline is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) at level AA.

- Contrast is at least 4.5:1 for body text and 3:1 for controls and large text. Aim for
  7:1 on small text, because every background is dark.
- Touch targets are at least 44 by 44 pixels. That is larger than the
  [AA minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) of 24.
- Focus is visible in both themes.
- The page reflows at narrow widths without sideways scrolling.
- Don't add `tabindex="0"` to content that can't be operated.

## Motion

One idea drives the motion: work gets joined up. Three rules follow from it.

1. A line draws at a steady speed, and each thing lights up as the line reaches it.
2. Anything that moves starts where it was and ends where it belongs. The van leaves a
   real gap under Inspecting, and each note flies to its own row in the record.
3. The words stay still. Headings and paragraphs don't fade or slide in.

Effects follow causes. The stock count drops when the item leaves the shelf, and the sold
count rises when it lands.

| What moves | How long |
| --- | --- |
| A button or switch answering a press | 0.1 to 0.16 s |
| A state change, or details opening | 0.2 to 0.3 s |
| A note or a card traveling | about 0.4 s |
| One stop along a line | 0.12 s (`--beat`) |
| A whole picture | 0.5 to 1.7 s |
| The five AI stages | under 2 s |

- `--ease` is for things that arrive, `--move` for things that travel, and `linear` for
  lines.
- Scrolling belongs to the visitor. Never change its speed, direction or stops.
- On wide screens the sample job changes one thing per step, and scrolling up reverses it.
  On phones the whole record fills in, one row after another. Either way it stays
  unfinished until the visitor answers the AI suggestion.
- A picture plays once, when half of it is in view. The five small pictures also replay
  when a mouse points at them.
- The square on the opening line tugs down twice, then waits. Nothing loops.
- Reveal a box with `clip-path` when it holds words. Scaling it would stretch them.
- Prefer `transform`, `opacity` and small `clip-path` areas. Never animate size or
  position properties that move other things.

The dots, the square that runs along the line and the blocks that clear when a system's
details open are small arcade touches. Don't add game characters, names, logos or mazes.

With `prefers-reduced-motion: reduce`, nothing slides or fades, pictures show their
finished state and the strip is hidden. The sample job still changes with each step.

## Building it

- Keep the first screen static so it doesn't wait for a script.
- Set a picture to its starting state only after the script has started.
- Start steps and pictures with `IntersectionObserver`. The squares beside the steps and
  the roles use `position: sticky`, so those lines need no script. The strip under the
  menu uses a CSS scroll timeline inside `@supports`, and other browsers leave it out.
- Paint dots with a gradient or a dashed SVG line with round ends. Safari draws thick dotted
  borders as squares.
- To make a line give way to another, let the new one grow over it. Safari can skip the
  last frame of a `clip-path` transition and leave part of the old line on the screen.
- Serve fonts from this site, subset, as WOFF2. Text outside plain English may load a
  second font file, so check the network panel after adding any.
- Keep the first screen free of late arrivals. Anything a script turns on needs its space
  from the start, which the `needs-js` class does.
- Add a runtime dependency only when native browser features can't do the job.

## Review checklist

- [ ] Light and dark both work, with the system setting and with the switch, and look
      clearly different.
- [ ] A printed page has dark text on white.
- [ ] The layout reflows at 320 pixels without horizontal scrolling.
- [ ] The job steps, AI question, lot trace and four AI decisions work with a keyboard.
- [ ] The sample job runs forward and backward.
- [ ] On a phone, scroll the whole page down and back up. Nothing covers the words, and
      every button in the record can be tapped.
- [ ] In Safari on an iPhone, upright and sideways, the dots are round, the line beside the
      past roles shows, and switching lots leaves nothing behind.
- [ ] A link to a section, such as `/#how`, opens at that section.
- [ ] The first screen shows that the page continues, at phone and desktop sizes.
- [ ] Reduced motion shows every state without animation.
- [ ] The page is readable with JavaScript turned off.
- [ ] The built files contain no readable email address.
- [ ] New copy follows the content guide.
- [ ] `npm run build` passes.
