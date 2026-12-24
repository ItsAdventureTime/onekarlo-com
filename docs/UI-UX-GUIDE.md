# UI and UX guide

The rules for layout, color, motion and interaction. For the words, see the
[content guide](CONTENT-GUIDE.md).

## Layout

- The page is one guided read from top to bottom: a sample job, the real systems, how
  the work gets done, past roles, the homelab and contact.
- The first screen must not look finished. The opening text stops short of the fold, so
  the dotted line, its label and the next heading are already in view. On narrow
  screens the label waits at the bottom edge instead.
- Each section is a full-width band with one idea. Navy bands open and close the page.
- Only the sample job sits in a window. Pictures elsewhere use a plain panel.
- A project puts the problem, what was built and the picture side by side, so a visitor
  doesn't have to connect them.
- Every project and each of the five systems has a line that starts "You'd want this if".
  The questions at the top of the work section jump to the matching project.
- Keep paragraphs near 65 characters per line.
- Collapse columns before text or controls become cramped.
- Leave more space between sections than between items in one section.

## Color

Tokens live in `src/styles/tokens.css`, and each has a light and a dark value.

| Color | What it means | How to draw it |
| --- | --- | --- |
| Blue | Still open: a visitor's question, a loose note, a missing part, a cost over plan, an AI suggestion waiting for a person | Dots or dashes where the shape allows |
| Brass | Settled and joined up | Solid, and always on navy |

- When something gets settled, its blue turns brass. A short key explains this in the
  opening and again beside the five systems.
- In the picture of how AI is used, the dotted blue arches are AI models at work and the
  solid brass line is Juan Karlo deciding. Every arch comes back down to that line.
- Navy fills the opening, the method and the contact bands. Neutral surfaces carry the
  rest.
- Pictures are navy in both themes (`color-scheme: dark` on the panel), so brass never
  sits on white.
- The main button is brass where it is the next step along the line. The keyboard focus
  ring on neutral surfaces is the one other use of blue.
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

- Contrast is at least 4.5:1 for body text and 3:1 for controls and large text.
- Touch targets are at least 44 by 44 pixels. That is larger than the
  [AA minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) of 24.
- Focus is visible in both themes.
- The page reflows at narrow widths without sideways scrolling.
- Don't add `tabindex="0"` to content that can't be operated.

## Motion

One idea drives the motion: a dotted line turns solid as work gets done. It appears in
the line beside the opening steps, the sample job, the method, the AI picture, the roles
and the strip under the menu.

- Scrolling belongs to the visitor. Never change its speed, direction or stops.
- The sample job changes one thing per step, and scrolling up reverses it. It stays
  unfinished until the visitor answers the AI suggestion.
- Everything else appears once, within about half a second, and stays.
- A picture may play once if the movement explains something, such as the van moving to
  Needs parts. The five small pictures also replay when they come back into view or a
  mouse points at them, and they rest on their last frame.
- The AI picture draws one stage after another, in about five seconds. Its text is there
  from the start.
- Movement that starts by itself ends within about six seconds. The square on the opening
  line tugs down three times, then waits.
- Each marker beside the steps and the roles turns brass only when the square reaches it.

The dots, the square that runs along the line and the blocks that clear when a system's
details open are small arcade touches. Don't add game characters, names, logos or mazes.

With `prefers-reduced-motion: reduce`, nothing slides or fades, pictures show their
finished state and the strip is hidden. The sample job still changes with each step.

## Building it

- Keep the first screen static so it doesn't wait for a script.
- Hide content for a reveal only after the script has started.
- Start steps and reveals with `IntersectionObserver`. The squares beside the steps and
  the roles use `position: sticky`, so those lines need no script. The strip under the
  menu uses a CSS scroll timeline inside `@supports`, and other browsers leave it out.
- Serve fonts from this site, subset, as WOFF2.
- Add a runtime dependency only when native browser features can't do the job.

## Review checklist

- [ ] Light and dark mode both work, with the system setting and with the switch.
- [ ] The layout reflows at 320 pixels without horizontal scrolling.
- [ ] The job steps, AI question, lot trace and four AI decisions work with a keyboard.
- [ ] The sample job runs forward and backward, and its pinned record leaves room for
      the text on a small phone.
- [ ] The first screen shows that the page continues, at phone and desktop sizes.
- [ ] Reduced motion shows every state without animation.
- [ ] The page is readable with JavaScript turned off.
- [ ] The built files contain no readable email address.
- [ ] New copy follows the content guide.
- [ ] `npm run build` passes.
