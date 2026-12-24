# UI and UX guide

The rules for layout, color, motion and interaction. For the words, see the
[content guide](CONTENT-GUIDE.md).

## Layout rules

- The page is one guided read from top to bottom: a sample job, the real systems, how
  the work gets done, past roles, the homelab, and contact.
- The first screen must not look finished. The opening text stops short of the fold, so
  the dotted line, its label, and the next heading are already in view. On narrow
  screens the label waits at the bottom edge instead.
- Each section is a full-width band with one idea. Navy bands open and close the page.
- Only the sample job sits in a window. Pictures elsewhere use a plain panel.
- Each project says what the problem was, what was built, and what its picture shows.
  A visitor should not have to connect them.
- Each project and each of the five systems has one line that starts "You'd want this if",
  so a visitor can tell whether it fits their own work. The questions at the top of the
  work section lead straight to the matching project.
- Keep paragraphs near 65 characters per line.
- Collapse columns before text or controls become cramped.
- Leave more space between sections than between items in one section.

## Color

Tokens live in `src/styles/tokens.css`, and each has a light and a dark value.

- Navy fills the opening, the method, and the contact bands. Neutral surfaces carry
  the rest.
- Blue means still open: a question a visitor brings, a loose note, a missing part, a cost over plan, an AI
  suggestion waiting for a person. Draw it as dots or dashes where the shape allows.
- Brass means settled and joined up. Draw it solid, and always on navy. The main button
  is brass because it is the next step along the line.
- When something gets settled, its blue turns brass. The page says this rule twice in a
  short key, in the opening and beside the five systems.
- In the picture of how AI is used, the dotted blue arches are AI models at work, and the
  solid brass line is Juan Karlo deciding. Every arch comes back down to that line.
- Pictures are navy in both themes (`color-scheme: dark` on the panel), so brass never
  sits on white.
- The keyboard focus ring on neutral surfaces is the one other use of blue.
- Do not use brass or blue as decoration, and never let color carry meaning alone.

## Interaction rules

- Use real buttons and links for actions.
- Keep `aria-pressed` accurate on the lot and payment rule buttons.
- The email address is never in the HTML or in readable form in a script. `startMail` in
  `src/small.ts` puts it together after a real click or key press. Without JavaScript,
  visitors still have the LinkedIn link.
- In the four AI decisions, a poor choice explains itself and stays put. Only a sound one
  moves on, and focus goes to the next heading.
- Keep the job steps as ordinary text that reads in order. The live region announces
  only the cost line when it changes.
- Keep visible focus styles in both themes.
- Give touch targets at least 44 by 44 pixels.
- Meet WCAG AA contrast: 4.5:1 for body text and 3:1 for controls and large text.
- Do not add `tabindex="0"` to content that cannot be operated.

Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) as the accessibility baseline.
The site should reflow without two-dimensional scrolling at narrow widths, and
interactive targets should meet the [minimum target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum).

## Performance

- Keep the first screen static so it does not wait for a script.
- Serve fonts from this site, subset, as WOFF2.
- Add a runtime dependency only when native browser features cannot do the job.

## Motion

One idea drives the motion: a dotted line turns solid as work gets done. It appears
in the line beside the opening steps, the sample job, the method, the AI picture, the
roles, and the strip under the menu.

- Scrolling belongs to the visitor. Never change its speed, direction, or stops.
- The sample job changes one thing per step, and scrolling up reverses it.
- Everything else appears once, within about half a second, and stays.
- A picture may play once if the movement explains something, such as the van moving to
  Needs parts. The five small pictures also replay when they come back into view or a
  mouse points at them, and they rest on their last frame.
- The AI picture draws one stage after another, in about five seconds. Its text is there
  from the start.
- Movement that starts by itself ends within about six seconds. The square on the opening
  line tugs down three times, then waits.
- The squares beside the steps and the roles use `position: sticky`, so the lines need no
  script. Each marker turns brass only when the square reaches it.
- The sample job stays unfinished until the visitor answers the AI suggestion.
- Start steps and reveals with `IntersectionObserver`. The strip under
  the menu uses a CSS scroll timeline inside `@supports`, so other browsers leave it out.

The dots, the square runner, and the blocks that clear when a system's details open are
small arcade touches. Do not add game characters, names, logos, or mazes.

With `prefers-reduced-motion: reduce`, nothing slides or fades, pictures show their
finished state, and the strip is hidden. The sample job still changes with each step.
Content is hidden for a reveal only after the script has started.

## Review checklist

- [ ] Light and dark mode both work, with the system setting and with the switch.
- [ ] Layout reflows at 320 pixels without horizontal scrolling.
- [ ] The job steps, AI question, lot trace, and four AI decisions work with a keyboard.
- [ ] The sample job runs forward and backward, and its pinned record leaves room for
      the text on a small phone.
- [ ] The first screen shows that the page continues, at phone and desktop sizes.
- [ ] The built files contain no readable email address.
- [ ] Reduced motion shows every state without animation.
- [ ] The page is readable with JavaScript turned off.
- [ ] New copy follows the content guide.
- [ ] `npm run build` passes.
