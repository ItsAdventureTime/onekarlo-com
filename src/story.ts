// The guided opening: four scattered notes become one job record as the page is read.
const STATUS = ['New', 'New', 'Waiting for a part', 'Part ordered', 'Ready to bill', 'Done'];

export function startStory(): void {
  const stage = document.querySelector<HTMLElement>('#stage');
  const status = document.querySelector<HTMLElement>('#status');
  const cost = document.querySelector<HTMLElement>('#cost');
  const travel = document.querySelector<HTMLElement>('#travel');
  const ai = document.querySelector<HTMLElement>('#ai');
  const record = document.querySelector<HTMLElement>('.record');
  const square = document.querySelector<HTMLElement>('.steps .rail b');
  const steps = [...document.querySelectorAll<HTMLElement>('.step')];
  if (!stage || !status || !cost || !travel || !ai || !record || !square || !steps.length) return;

  const rows = [...stage.querySelectorAll('.rows li')];
  const stops = [...stage.querySelectorAll('.track a')];
  let step = 0;
  let answer: 'add' | 'skip' | null = null;

  function costText(): string {
    if (step < 4) return 'Nobody knows yet. The job isn’t finished.';
    if (answer === 'add') return 'The visit, the valve and the travel, all on one record.';
    if (answer === 'skip') return 'The visit and the valve. Someone decided the travel isn’t billable.';
    return 'The visit and the valve. Travel time still needs a decision.';
  }

  function show(next: number): void {
    step = next;
    stage!.dataset.step = String(step);
    // From step 4 the bill waits for a person, and nothing looks finished until they answer.
    const waiting = step >= 4 && !answer;
    stage!.toggleAttribute('data-waiting', waiting);
    status!.textContent = waiting ? 'Needs a decision' : STATUS[step];
    status!.toggleAttribute('data-open', step < 5 || waiting);
    rows.forEach((row, i) => row.classList.toggle('on', step > i));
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

  const wide = matchMedia('(min-width: 860px)');
  const short = matchMedia('(min-width: 860px) and (max-height: 599px)');
  let watch: IntersectionObserver | undefined;

  // A step is reached when its heading passes the brass square. Wide screens keep the record
  // beside the steps, so it changes with each one. On phones it comes after the fourth step
  // and fills in once its top is well on the screen.
  function listen(): void {
    watch?.disconnect();
    if (short.matches) return show(4); // The record isn’t pinned here, so show it filled in.
    const line = Math.round(parseFloat(getComputedStyle(square!).top) + square!.offsetHeight / 2);
    const passed = (el: HTMLElement) => el.getBoundingClientRect().top <= line;
    const update = () => {
      const met = steps.filter(passed).length;
      steps.forEach((el, i) => el.classList.toggle('on', met > i));
      const next = wide.matches ? met : passed(record!) ? Math.max(met, 4) : 0;
      if (next !== step || !stage!.dataset.step) show(next);
    };
    watch = new IntersectionObserver(update, { rootMargin: `-${line}px 0px -${innerHeight - line - 1}px 0px` });
    [...steps, record!].forEach((el) => watch!.observe(el));
  }

  // Phones change height whenever the address bar hides, so only a new width counts.
  let width = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === width && !short.matches) return;
    width = innerWidth;
    listen();
  });
  listen();
}
