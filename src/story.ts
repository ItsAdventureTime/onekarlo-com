// The guided opening: four scattered notes become one job record as the page is read.
import { spot } from './reveal';

const STATUS = ['New', 'New', 'Waiting for a part', 'Part ordered', 'Ready to bill', 'Done'];

export function startStory(): void {
  const stage = document.querySelector<HTMLElement>('#stage');
  const status = document.querySelector<HTMLElement>('#status');
  const cost = document.querySelector<HTMLElement>('#cost');
  const travel = document.querySelector<HTMLElement>('#travel');
  const ai = document.querySelector<HTMLElement>('#ai');
  const record = document.querySelector<HTMLElement>('.record');
  const steps = [...document.querySelectorAll<HTMLElement>('.step')];
  if (!stage || !status || !cost || !travel || !ai || !record || !steps.length) return;

  const rows = [...stage.querySelectorAll('.rows li')];
  const stops = [...stage.querySelectorAll('.track a')];
  const notes = [...stage.querySelectorAll<HTMLElement>('.slip')];
  const go = document.querySelector<HTMLAnchorElement>('#show');
  const wide = matchMedia('(min-width: 860px) and (min-height: 600px)');
  const tablet = matchMedia('(min-width: 720px) and (min-height: 900px)');
  let step = 0;
  let answer: 'add' | 'skip' | null = null;
  let paper = false;

  function costText(): string {
    if (step < 4 || !answer) return 'Nobody knows until the job is finished.';
    if (answer === 'add') return 'The visit, the valve and the travel, all on one record.';
    return 'The visit and the valve, because someone decided the travel isn’t billable.';
  }

  // On wide screens the notes that are not joined up yet wait along the top edge of the record.
  // Where the window is too short for that, they all go in with the first one.
  let room = false;
  let aimed = false;
  function aim(): void {
    aimed = true;
    const page = spot(record!);
    room = page.y - spot(stage!).y > 56;
    // Everything is measured first and written after, so the page is laid out only once
    const ways = notes.map((note, i) => {
      const from = spot(note);
      const middle = { x: from.x + note.offsetWidth / 2, y: from.y + note.offsetHeight / 2 };
      const row = rows[i] as HTMLElement;
      const goal = spot(row);
      const way = (x: number, y: number) => `${Math.round(x - middle.x)}px ${Math.round(y - middle.y)}px`;
      return {
        row: way(goal.x + row.offsetWidth * 0.5, goal.y + row.offsetHeight / 2),
        wait: way(page.x + record!.offsetWidth * (0.28 * i - 0.09), page.y - note.offsetHeight / 4 + 6),
      };
    });
    stage!.toggleAttribute('data-queue', room);
    notes.forEach((note, i) => {
      note.style.setProperty('--row', ways[i].row);
      note.style.setProperty('--wait', ways[i].wait);
    });
  }

  function show(next: number): void {
    if (next && !aimed && wide.matches) aim();
    step = next;
    stage!.dataset.step = String(step);
    // From step 4 the bill waits for a person, and nothing looks finished until they answer.
    const waiting = step >= 4 && !answer;
    stage!.toggleAttribute('data-waiting', waiting);
    status!.textContent = waiting ? 'Needs a decision' : STATUS[step];
    status!.toggleAttribute('data-open', step < 5 || waiting);
    rows.forEach((row, i) => row.classList.toggle('on', step > i));
    notes.forEach((note, i) => {
      const joined = wide.matches && !paper && step > (room ? i : 0);
      note.classList.toggle('joined', joined);
      note.classList.toggle('waits', wide.matches && !paper && step > 0 && !joined);
    });
    stops.forEach((stop, i) => {
      stop.classList.toggle('on', step > i && !(waiting && i === 3));
      if (step === i + 1) stop.setAttribute('aria-current', 'step');
      else stop.removeAttribute('aria-current');
    });
    ai!.inert = !waiting;
    travel!.hidden = answer !== 'add';
    const text = costText();
    if (cost!.textContent !== text) cost!.textContent = text;
  }

  function decide(choice: 'add' | 'skip'): void {
    answer = choice;
    show(step);
    cost!.tabIndex = -1;
    cost!.focus({ preventScroll: true });
  }
  document.querySelector('#ai-add')?.addEventListener('click', () => decide('add'));
  document.querySelector('#ai-skip')?.addEventListener('click', () => decide('skip'));

  let watch: IntersectionObserver | undefined;
  let early: IntersectionObserver | undefined;
  let below: IntersectionObserver | undefined;

  // A step is reached when its heading passes the brass square, 56% down the screen. Wide
  // screens keep the record beside the steps, so it changes with each one. On phones it comes
  // after the fourth step, fills in as soon as its top is clearly on the screen, and
  // only empties again when it has left at the bottom. The margins are shares of the screen
  // because phones grow taller when the address bar hides.
  function listen(): void {
    watch?.disconnect();
    early?.disconnect();
    below?.disconnect();
    aimed = false;
    // On phones the notes have a screen of their own, so the button goes there first. A tablet
    // already shows them.
    if (go) go.hash = wide.matches || tablet.matches ? '#s1' : '#notes';
    const passed = new Set<Element>();
    const update = () => {
      const met = steps.filter((el) => passed.has(el)).length;
      steps.forEach((el, i) => el.classList.toggle('on', met > i));
      const next = wide.matches ? met : passed.has(record!) ? Math.max(met, 4) : 0;
      if (next !== step || !stage!.dataset.step) show(next);
    };
    const reach = (entries: IntersectionObserverEntry[]) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) passed.add(target);
        else if (target !== record) passed.delete(target);
      }
      update();
    };
    watch = new IntersectionObserver(reach, { rootMargin: '100000px 0px -44% 0px' });
    early = new IntersectionObserver(reach, { rootMargin: '100000px 0px -12% 0px' });
    below = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || !passed.delete(record!)) return;
        update();
      },
      { rootMargin: '100000px 0px 0px 0px' },
    );
    steps.forEach((el) => watch!.observe(el));
    early.observe(record!);
    below.observe(record!);
  }

  // Phones change height whenever the address bar hides, so only a new width or layout counts.
  let width = innerWidth;
  let pinned = wide.matches;
  addEventListener('resize', () => {
    if (innerWidth === width && wide.matches === pinned) return;
    width = innerWidth;
    pinned = wide.matches;
    listen();
  });
  listen();

  // Paper gets the whole story: the notes as they were, and the finished record.
  addEventListener('beforeprint', () => {
    const before = answer;
    paper = true;
    answer ??= 'add';
    show(5);
    addEventListener(
      'afterprint',
      () => {
        paper = false;
        answer = before;
        show(step);
        listen();
      },
      { once: true },
    );
  });
}
