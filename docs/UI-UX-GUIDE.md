# UI and UX guide

The rules for layout, color, motion and interaction. For the words, see the
[content guide](CONTENT-GUIDE.md).

## Layout

### The whole page

- The page is one guided read from top to bottom: a sample job, the real systems,
  Delegate Ops, how the work gets done, past roles, the homelab, the passion project and
  contact.
- Each section is a full-width band with one idea. The strongest band color opens and closes
  the page.
- The page grows with the window, up to 1800 pixels, so a large monitor isn't mostly margin.
- Leave more space between sections than between items in one section. The top of the next
  section should show before the last one is finished.
- Keep paragraphs near 65 characters per line, and one sentence long.
- Bold words use the full text color inside a softer paragraph, so a scanning eye lands on them.
  The [content guide](CONTENT-GUIDE.md#easy-to-scan) says when to use bold.
- Collapse columns before text or controls become cramped.
- The strip along the top and the line at the left are the same track: 28 pixels wide, or 20
  on phones, with a thick brass line inside. Use `--track` and `--line` for any new one.
- The menu shows all six links on phones and desktops. Phones get two rows of three.
- Only from 720 to 799 pixels is there no room for Delegate Ops. That section comes right after
  the work, so a visitor still meets it.
- The menu holds page sections and the theme switch. Ways to get in touch sit at the end.
- Name a menu link after what people will find there, in familiar words. "Passion project" says
  more than "Unfinished" did. NN/g's [menu checklist](https://www.nngroup.com/articles/menu-design/)
  asks for clear, specific and familiar labels.

### The first screen

- On wide screens the opening has the first screen to itself. The first step starts below it.
  Pulling that heading up into view made the opening look cramped and gave no reason to scroll.
- The first screen must still not look finished. "Scroll to connect the dots" sits at its
  bottom edge, and the dotted lines run off the screen. On windows about 700 pixels high or
  less, the lines do that alone. On phones the notes' heading shows below the button.
- Keep the opening short enough that its button still shows on a laptop screen of 1366 by 680.
- Pin the job record only where it fits beside the steps, from 860 pixels wide and 600
  high. Any smaller window gets the phone layout, including a phone held sideways. Nothing
  is pinned there except the progress strip, so no picture can cover the words. The menu
  bar is pinned from 720 pixels wide and 600 high.

### Phones

- On phones, give each screen one idea. The first holds the name, the menu, the title, the
  headline, the three questions, a short introduction and one button. The notes get a screen
  of their own, and so does each step. Don't shrink the wide layout to fit.
- On phones the title starts about 40 pixels below the menu, whatever the screen height. A gap
  that grew with the screen left an empty hole on tall phones.
- On phones, leave at least 20 pixels between the progress strip and the name in the menu.
- On phones the strip sits 8 pixels from the top and the sides, the same distance as the line
  at the left. The space around it is filled in, so scrolling text never shows through.
- Nothing covers the strip or the line at the left, not even a shadow. On phones the job
  record sits beside the line.
- Projects, systems and past roles need clear space between them on phones: about 100, 76 and
  68 pixels. Inside one project, a label stays close to its own paragraph.
- On phones, a chain of steps fills the width of its picture, with equal boxes and the line
  through the middle.

### Projects and pictures

- Every project and each of the five systems has a line that starts "You'd want this if".
  The questions at the top of the work section jump to the matching project.
- A project puts the text on one side and the picture on the other, and the sides swap
  from one project to the next. Never leave a heading alone beside an empty column.
- Only the sample job sits in a window. Pictures elsewhere use a plain panel.
- The lot trace runs from top to bottom at every width. On phones each lot has its line at
  the left, and every box hangs off it at the same width and height. The stage names sit in
  the gaps.
- A label inside a small picture, such as Saved or Photo, is only as wide as its word and
  keeps clear of the edge around it. Check it at 1000 pixels, where the pictures are narrowest.

## Color

Tokens live in `src/styles/tokens.css`:

- **Light** is a mid navy with pale text. Its bands are a step brighter than the page.
- **Dark** is the same navy, close to black, also with pale text. Its bands and panels are
  light enough to stand apart.

In light mode the pictures must not blend into the page. Windows and picture panels are the
deepest navy (`--win`, `--panel`) with a pale frame (`--frame`). The boxes inside a picture
are bright blue (`--tile`). The loose notes in the opening are pale blue with dark text
(`--note`), because nobody has joined them up yet. Dark mode has no frame.

A visitor should be able to tell the two themes apart at a glance. Blue and brass keep their
meaning in both. Neither theme uses white or a pale color for the page. The tracks that carry
the lines are darker than the page in light mode and brighter in dark mode, so they stand out
in both. Inside a window they use `--rail-in`.

| Color | What it means | How to draw it |
| --- | --- | --- |
| Blue | Still open: a visitor's question, a loose note, a missing part, a cost over plan, an AI suggestion waiting for a person | Dots or dashes where the shape allows |
| Brass | Settled and joined up | Solid |

- When something gets settled, its blue turns brass. A short key explains this in the
  opening and again beside the five systems.
- On the first screen the title is brass, because that part is settled. The three questions
  under the headline are blue, because nobody has answered them yet.
- In the picture of how AI is used, the dotted blue arches are AI models at work and the
  solid brass line is Juan Karlo deciding. Every arch comes back down to that line.
- There are three brass tokens. `--brass` fills shapes and draws on the tracks. `--wire` is for
  lines and borders on a plain background. `--wire-ink` is for words, and is a little paler
  in light mode. Print uses darker values for the last two.
- Print has its own colors at the end of `tokens.css`, and its own rules at the end of
  `components.css`. The scripts finish the sample job and every picture just before printing.
- Give every button its own background, or `none`. Otherwise the browser picks a gray.
- A color change also goes into `public/404.html`, the two `theme-color` tags in
  `index.html`, `src/theme.ts` and the share image.
- The main button is brass where it is the next step along the line. The keyboard focus
  ring is the one other use of blue.
- Don't use brass or blue as decoration, and never let color carry meaning alone.

## Type and name

- **Headings, the name and large buttons** use Schibsted Grotesk at weight 800, a sturdy font
  of normal width.
- **Everything else** uses Red Hat Text. The heading font has one weight, too heavy for long
  lines.
- Don't use a font drawn extra wide. The last one looked stretched, and on some phones it
  pushed the "Connect" button onto a second row.
- **The word "dots"** in the headline is drawn in blue dots, because they aren't connected
  yet. Use this once. A second dotted word would be decoration.
- **The mark** is one brass line with two turns. It sits beside the name in the menu, in the
  browser tab and on the share picture.
- The menu drops the mark where there's no room, from 720 to 799 pixels.
- After changing a heading or the menu, check every width from 320 to 2560 pixels. Include 375
  and 390, because many phones have those.

## Interaction

- Use real buttons and links for actions.
- Keep `aria-pressed` accurate on the lot, payment rule and job match buttons.
- In the job match, pressing something you can show answers one line of the job. It never
  adds up to a score. The live region reads out the answer that just changed.
- In the four AI decisions, a poor choice explains itself and stays put. Only a sound one
  moves on, and focus goes to the next heading. The last decision counts only after the
  visitor has seen a payment go through.
- Keep the job steps as ordinary text that reads in order. The live region announces
  only the cost line when it changes.
- The email address is never in the HTML or in a script. "Show my email" starts a Cloudflare
  Turnstile check in place, with no pop-up, and the Worker sends the address once it passes.
  Without JavaScript, visitors still have the LinkedIn link.
- While the check runs, the button has blue dots around it. The address that replaces it has
  a brass edge, because it's settled.
- A failed check says what happened and what to do, and the button works again.
- From 960 pixels wide, the three ways to get in touch sit on one line and are exactly the same
  size. LinkedIn is the main one, so it's the brightest. On phones it takes the first line, and GitHub and the email
  share the next.
- LinkedIn's button follows the theme. Light mode shows the blue
  logo on white. Dark mode shows the white logo on LinkedIn's blue.
- LinkedIn's [brand rules](https://brand.linkedin.com/in-logo) allow the logo in blue, white
  or black, with its shape unchanged. LinkedIn offers no ready-made button in two themes. Its
  profile badge [ended in December 2026](https://www.linkedin.com/help/linkedin/answer/a517984).
- GitHub is shown with its own logo and name, white on navy. Its
  [brand rules](https://brand.github.com/foundations/logo) don't allow other colors, effects
  or changes to the shape.
- One arrow sits in the lower right corner, where people look for it. It points down and leads
  to the end of the page. There it turns over and leads back to the top.
- Once it points up, it stays that way until the visitor is back at the top. Scrolling up a
  little to read something again must not turn it around.
- It stays out of the menu, because on phones the menu scrolls away with the page.
- It appears after the first bit of scrolling, so the first screen stays clear. Keyboard focus
  brings it up too, and the footer leaves room for it.
- The arrow has no visible words. Its name for screen readers changes with its direction.

## Accessibility

The baseline is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) at level AA.

- Contrast is at least 4.5:1 for body text and 3:1 for controls and large text. Aim for
  7:1 on small text.
- Touch targets are at least 44 by 44 pixels. That is larger than the
  [AA minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) of 24.
- Focus is visible in both themes.
- The page reflows at narrow widths without sideways scrolling.
- Don't add `tabindex="0"` to content that can't be operated.

## Motion

### The idea

One idea drives the motion: loose pieces get joined up, and the visitor's scrolling does
the joining. Four rules follow from it.

1. What is below the screen is still loose. It settles as it comes into view, stays settled
   once it has been passed, and comes loose again only after it has left the screen at the
   bottom. The lines rewind the same way.
2. A line draws at a steady speed, and each thing lights up as the line reaches it.
3. Anything that moves starts where it was and ends where it belongs. The van leaves a real
   gap under Inspecting, and each note travels to its own row in the record.
4. Words don't move. A heading or paragraph lights up once, where it stands, as it comes onto
   the screen. It is never dim while it waits, and it doesn't replay. The one exception is
   text a visitor asks for by opening "What's inside" or "How it works".

Effects follow causes. The stock count drops when the item leaves the shelf, and the sold
count rises when it lands. An answer stays blue until the line that settles it arrives.

### The opening

The opening is the main event, and everything after it is quieter:

- **Wide screens:** the first note goes into the record while the other three wait on its
  top edge. Each one leaves when its own step comes up. In a window too short for the
  queue, all four go in together.
- **Phones:** four large notes land on the page as they come into view. When the square on
  the line reaches one, the note straightens, gets a brass border and is joined to the line.
  Its loose dots disappear. Every step then has an empty dashed box, and a tidy entry fills it
  when the line gets there. The record repeats all four at the end.
- **Both:** the record stays unfinished until the visitor answers the AI suggestion.

### Panels and the unfinished line

"What's inside" and "How it works" slide open. Each word then rises and grows into place, a
fortieth of a second after the one before it, and every line starts a little after the line
above. The longest list takes about 1.2 seconds. Closing only slides the panel shut.

The unfinished project has a line of its own. It runs as far as the work got, the square
stops there and pulls forward twice, and the rest stays dots.

### How long things take

The same kind of move takes the same time everywhere. The names are in `src/styles/tokens.css`:

| Name | What moves | Time |
| --- | --- | --- |
| `--press` | A button giving way | 0.1 s |
| `--tint` | A color changing | 0.14 s |
| `--fade` | Something appearing or leaving where it stands | 0.2 s |
| `--quick` | An arrow turning, a panel closing | 0.3 s |
| `--settle` | A small part, a word, a panel opening | 0.45 s |
| `--land` | A card, a box or a whole picture | 0.6 s |
| `--travel` | A note crossing to its row, the theme spreading | 0.8 s |
| `--beat` | A line, to a stop nearby | 0.24 s |
| `--leg` | A line, to a stop further on | 0.45 s |
| `--next` | The wait between items in a group | 0.1 s |

- Use one of these before writing a new number.
- A scene with a story of its own keeps its own times. Those are the van, the five small pictures,
  the chat and the square's pull at the start.
- A whole picture is done in 1 to 2.5 seconds.
- Every button gives way by the same 3 percent.

### Timing

- Motion has to be noticed to be worth its cost. An earlier version kept most moves under
  0.4 seconds, and on a real phone it looked as if nothing moved. Judge it at normal
  scrolling speed, not frame by frame.
- `--join` is for loose pieces settling, `--ease` for small things that appear, `--move`
  for things that travel, and `linear` for lines.
- To slow an animation down, make its times longer. Safari before 27.3 runs any playback rate
  other than 1 on the main thread.
- A picture starts as soon as its top edge is on the screen, and on wide screens a little
  after that. Each part of a tall picture, and each row of the job match, starts on its
  own. Waiting for half of a picture to show made everything look late on phones.
- A loose piece is moved and enlarged while it waits, so an observer sees it a little early.
  Allow for that in the observer's margin, or it lands off screen.
- The five small pictures start at 10% on phones and 30% on wide screens. They replay when
  tapped or pointed at.

### Words stay readable

- Nothing with words on it may fade, shrink or leave while it can still be read. The notes
  used to vanish halfway up a phone screen, right where people were reading. Now they only
  leave by scrolling off the top.
- Loose pieces tilt a few degrees at most, and must stay readable while they wait.
- Reveal a box with `clip-path` when it holds words. Scaling it would stretch them.
- Fade single words through their color, not with `opacity`, which would give every word its
  own graphics layer. End animations with `backwards`, not `both`, unless the last frame has
  to stay.

### The lines

- The square on the opening line pulls down to show it can move. It stops at the first
  scroll. Nothing loops.
- On wide screens a line ends at its last marker, never partway down an empty screen.
- On phones one line runs beside the whole page, from the menu to the last section. Past roles
  hang off it too. When it stopped after the sample job, it looked like it had gone missing.
- Over the last half screen its square moves down faster, so the line and the strip are both
  complete at the end of the page.
- When a box pops and carries a piece of line with it, put its `transform-origin` on the
  line, so the line stays still.

### The visitor is in charge

- Scrolling belongs to the visitor. Never change its speed, direction or stops.
- Three things follow the scrolling: the strip, the square on the line, and the job record that
  stays in place on wide screens. Don't add backgrounds that drift at another speed. They would
  compete with the line, and moving layers make some people feel sick.
- A marker lights up when the square's lower edge touches it. A note joins when its middle meets
  the middle of the square.
- On phones the first button stops with all the notes still loose, so a press never skips
  them.
- Changing the theme spreads the new colors from the button in a growing square.

### Smooth on every device

- Prefer `transform`, `opacity` and small `clip-path` areas. Don't animate size or position
  properties that move other things. The panels that slide open are the only exception.
- Keep a shadow, outline or color change out of the animation that moves something. One of
  those is enough to put the whole move back on the main thread. The van's shadow and outline
  have animations of their own for that reason.
- Never play what has already left the top of the screen. After adding a class from an observer,
  call `skipPassed` with its entries, so a quick flick doesn't start dozens of animations at once.
- Don't add `will-change`. Each use holds graphics memory, and nothing here has needed it.
- In scripts, measure everything first and write styles after. Mixing the two makes the
  browser lay out the page again for each item.
- `:is()` can't hold `::before` or `::after`. The browser drops them without a warning, so
  write those selectors out.

### Arcade touches and reduced motion

The dots and the square that runs along the line are small arcade touches. Don't add game
characters, names, logos or mazes.

With `prefers-reduced-motion: reduce`, nothing travels. Colors and short fades stay,
because they show what changed. Pictures are already joined up. The strip still follows the
scrolling, and the sample job still changes with each step.

## Building it

- Keep the first screen static so it doesn't wait for a script.
- Set a picture to its starting state only after the script has started.
- Start steps and pictures with `IntersectionObserver`. The squares beside the steps and
  the roles use `position: sticky`, so those lines need no script. The strip uses a CSS
  scroll timeline where there is one and `startStrip` where there isn't. The end of the phone
  line, `.thread`, uses one too. Tie nothing else to the scroll position. Everything else
  gets a class when it is reached and plays on its own.
- A new picture joins the motion through the lists at the top of `startReveal`. A new section
  also needs a height guess, `--tall`, in `src/styles/main.css`.
- Keep the browser's own `details` element. `::details-content` and `interpolate-size` slide it
  open. A browser without them opens it at once, and the words still move. Once the words
  have landed, `startDetails` turns them back into plain text, so a screen reader reads whole
  sentences.
- Use `onLine` in `src/reveal.ts` for anything the square on the line sets off. It measures down
  from the top of the screen, where the square is. A share of the screen's height is wrong there,
  because a phone's screen grows when the address bar hides and the square stays put.
- For anything else, give an observer's margin as a share of the screen.
- `offsetLeft` and `offsetTop` ignore transforms. Use `spot` in `src/reveal.ts` to measure
  something that may be moved or tilted at that moment.
- Paint dots with a gradient or a dashed SVG line with round ends. Safari draws thick dotted
  borders as squares.
- To make a line give way to another, let the new one grow over it. Safari can skip the
  last frame of a `clip-path` transition and leave part of the old line on the screen.
- Load the fonts of the first screen early, with `preload` in the head. The stand-ins in
  `fonts.css` take up the same room, so little moves when the real ones arrive.
- Serve fonts from this site, subset, as WOFF2. Text outside plain English may load a
  second font file, so check the network panel after adding any.
- Keep the first screen free of late arrivals. Anything a script turns on needs its space
  from the start, which the `needs-js` class does.
- Add a runtime dependency only when native browser features can't do the job.

## Review checklist

- [ ] Light and dark both work, with the system setting and with the switch, and look
      clearly different.
- [ ] In light mode, every picture stands off the page at a glance.
- [ ] Every "What's inside" and "How it works" opens and closes smoothly, with a mouse, a
      finger and a keyboard.
- [ ] A printed page has dark text on white, and every picture on it is joined up.
- [ ] The layout reflows at 320 pixels without horizontal scrolling.
- [ ] The job steps, AI question, lot trace, four AI decisions and job match work with a
      keyboard.
- [ ] The sample job runs forward and backward.
- [ ] On a phone, scroll the whole page down and back up. Nothing covers the words, and
      every button in the record can be tapped.
- [ ] On a phone, scroll slowly past the four notes. Each one can be read until it reaches the
      top of the screen.
- [ ] In Safari on an iPhone, upright and sideways, the dots are round, the line beside the
      past roles shows, and switching lots leaves nothing behind.
- [ ] A link to a section, such as `/#how`, opens at that section.
- [ ] The first screen shows that the page continues, at phone and desktop sizes. On a desktop
      the next heading isn't on it.
- [ ] On a phone, the line at the left is there on every screen and complete at the end.
- [ ] On a phone and on a desktop, the notes and pictures visibly join up at normal scrolling
      speed, and do it again after scrolling back up. The words stay where they are.
- [ ] Both yellow lines are easy to see, the left one shows from its very start, and nothing
      covers either of them at any point on the page.
- [ ] After a quick flick down, or the link to the bottom, everything above is already joined up
      when you scroll back.
- [ ] Reduced motion shows every state, and nothing travels except the strip and the
      square on the line.
- [ ] The page is readable with JavaScript turned off.
- [ ] The built files contain no email address, readable or scrambled.
- [ ] "Show my email" shows the address after the check, and Copy copies it. With the check
      blocked, it explains what to do.
- [ ] After the bottom, the arrow still points up when you scroll up a little.
- [ ] The arrow reaches the very bottom, turns over, reaches the very top, and never covers
      the footer.
- [ ] The LinkedIn logo is blue on white in light mode and white on blue in dark mode.
- [ ] The three contact buttons are the same size on a desktop, also on a very wide screen.
- [ ] Nothing loads from another site before "Show my email" is pressed.
- [ ] Reading only the headings and the bold words still tells the story.
- [ ] New copy follows the content guide.
- [ ] The date in `public/sitemap.xml` matches the last real change to the page.
- [ ] `npm run build` passes.
