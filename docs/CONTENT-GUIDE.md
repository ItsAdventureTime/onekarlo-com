# Content guide

The rules for the words on the site. For how things look and move, see the
[UI and UX guide](UI-UX-GUIDE.md).

## Keep private

Leave these out of the site and out of this repository:

- names, logos and domains of clients and companies, except Juan Karlo's own Delegate Ops;
- cities, countries and other places;
- IP addresses, hostnames, usernames, email addresses and private file paths;
- passwords, keys, tokens, ticket numbers and database names;
- real screenshots, and any mix of numbers and dates that points to one client.

A framework or platform may be named when it says something about the work. If a detail
only helps someone guess who the client was, take it out.

**Live demos are the one exception.** Juan Karlo decides which ones get a link. The button says
what the system does, never who it was built for, even if the demo or its address shows a name.

## The message

The first screen answers three things in this order:

1. **What they do.** "Full-stack product engineer", right above the headline. The title, the
   search description, the share picture and the last role all use the same words.
2. **What they solve.** Three questions a business owner would really ask, such as "Did that
   job make money?" Give each one its own line, and keep it short enough to stay on that
   line on a small phone. Keep them general, so they never point to one client.
3. **Where they come from.** Virtual assistant work is the foundation. Say "foundation", not
   "first job", so it matches the full timeline.

The headline stays "I connect the dots, then build what's missing." Three ideas carry the rest
of the page:

- **Many roles.** Teaching, legal work, support, coordination and engineering all count. Name
  the real roles instead of writing "multi-skilled" or "multi-talented".
- **Adaptable.** Show it with something that happened, such as building a job costing system
  without an accounting background.
- **Asks why.** They take a process apart, work backward from what went wrong and look for
  the reason behind the reason. The code comes after that.

Say each idea once in a section. If a heading already says it, the text below adds something
new.

## Easy to scan

Most visitors scan the page and few read every word. Write for the first group, and leave
the rest one press away.

**The test:** read only the headings and the bold words. They should tell the whole story.

### Length

- One sentence per paragraph, 18 words at most.
- One idea per sentence. If a second one creeps in, cut it or give it its own line.
- Up to four short lines in a row are fine. After that, use a list or let the picture show it.
- One question per line. Never run them together.

### Headings and bold words

- Put the words that matter first. Many people see only the first two or three.
- A heading says what the section holds, so "The free career guide I still want to finish"
  works and "There's one I still want to finish" doesn't.
- Bold one short phrase in a paragraph at most, and only when it means something by itself.
- Skip the bold where a label already does the job, such as "The problem" or a job title.

### Extra detail

- Rules and exceptions go under "How it works" or "What's inside", one per line.
- Start each line with the word that sets it apart.

### Where this comes from

- Nielsen Norman Group on
  [how people read online](https://www.nngroup.com/articles/how-people-read-online/),
  [scanning by headings](https://www.nngroup.com/articles/layer-cake-pattern-scanning/) and
  [what to do about it](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/).
- GOV.UK on [clear language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/).
  It allows 25 words a sentence and five sentences a paragraph. This site is stricter.

## How it should sound

- Write in English (US), in the first person, the way Juan Karlo would explain it across a
  table. Use contractions, and talk to the reader as "you".
- Be encouraging. It's fine for a visitor's problem to be messy, and they don't need a plan
  before getting in touch.
- Convince with details, not adjectives. "Expiry dates were behind slow, separate screens" does
  more than "a powerful solution".
- Describe what people do first and the technology second.
- Use sentence case for headings and buttons.
- State only what is true and can be backed up. Leave out any result, number or quote
  that nobody measured or said.
- Say so when an example is made up.
- Use the full name, Juan Karlo de Guzman, or just Juan Karlo.
- Read new text aloud before publishing it. If it sounds like a pitch, rewrite it.

## Past roles

- The list opens with virtual assistant, marked "My foundation", and ends with full-stack
  product engineer, marked "What I do now". The roles between them run forward in time, and
  a new one goes just before the last.
- Use the titles from LinkedIn. Virtual assistant and executive assistant are two different
  roles, years apart, so keep both.
- One sentence each: what they did, and nothing about results.
- Leave out dates and employers. The link to LinkedIn covers those.

## Projects

Each full project in `#work` has text on one side and a picture on the other.

| Part | What it says |
| --- | --- |
| Title | What the system does, without a product or client name |
| You'd want this if | One situation a client would recognize, in the words they'd use |
| The problem | What was going wrong before, in one sentence |
| What I built | The answer in one sentence |
| Live demo | Only if there is one: "Try the inventory demo", then what to expect |
| How it works | Concrete rules, one per line, inside a `details` element |
| Tools | Technologies only |
| Picture | A redrawn screen with made-up data |
| Caption | One sentence about what the picture shows |

A project can also say what the hard part was. Job costing does.

The class report project is one AI prompt that works like an agent. Call it a prompt, not an
app or a program. The transcript in its picture is made up.

The five shorter entries have a moving picture, a title, the "You'd want this if" line
and one sentence. Screen readers skip that picture, so the sentence has to say what it
shows.

A "You'd want this if" line describes the visitor's problem. It isn't a claim about past
results.

The questions at the top of the section are the same problems, asked the way a visitor
would ask them. When a project changes, check the question that links to it.

## The copy for AI agents

- The build makes `/index.md` from the page, so new text needs no extra step there.
- `/llms.txt` is written by hand. Update it when a section or a profile link changes.
- Neither may say more than the page does.

## The passion project

The last section before contact is about a personal project that is on hold.

- The menu calls it "Passion project", and the tag beside its heading says "On hold".
- Say plainly that it isn't finished. Keep what exists apart from what is planned.
- Nobody can use the check yet, so write "you'd get a reason", not "you get a reason".
- Leave out its name, address, dates and the places where it was shared.
- Don't claim users, results, partners or a launch date.
- The example job is made up. An answer describes one line of the job, never the person, and
  there is no score.

## AI

Juan Karlo makes the decisions. Different AI models plan, build and review, because each
is good at different things, and a person tests the result by hand. Never write that AI
does the work alone, or that Juan Karlo only checks it afterward.
