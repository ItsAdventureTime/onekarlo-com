// The guided opening: four scattered notes become one job record as the page is read.
const STATUS = ['', 'New', 'Waiting for a part', 'Part ordered', 'Ready to bill', 'Done'];

export function startStory(): void {
  const stage = document.querySelector<HTMLElement>('#stage');
  const status = document.querySelector<HTMLElement>('#status');
  const cost = document.querySelector<HTMLElement>('#cost');
  const travel = document.querySelector<HTMLElement>('#travel');
  const ai = document.querySelector<HTMLElement>('#ai');
  const steps = [...document.querySelectorAll<HTMLElement>('.step')];
  if (!stage || !status || !cost || !travel || !ai || !steps.length) return;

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
    steps.forEach((el, i) => el.classList.toggle('on', step > i));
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

  const small = matchMedia('(max-height: 599px), (max-width: 359px)');
  const narrow = matchMedia('(max-width: 859px)');
  let watch: IntersectionObserver | undefined;

  // A step is current once its heading passes one line: in the free space below the
  // pinned record on narrow screens, a little under the middle on wide ones.
  function listen(): void {
    watch?.disconnect();
    if (small.matches) return show(4); // The record isn’t pinned here, so show it filled in.
    const height = stage!.offsetHeight;
    document.documentElement.style.setProperty('--stage', `${height + 4}px`);
    const taken = height + (parseFloat(getComputedStyle(stage!).top) || 0);
    document.documentElement.style.setProperty('--held', `${taken}px`);
    const line = Math.round(narrow.matches ? taken + (innerHeight - taken) * 0.4 : innerHeight * 0.56);
    watch = new IntersectionObserver(
      () => show(steps.filter((el) => el.getBoundingClientRect().top <= line).length),
      { rootMargin: `-${line}px 0px -${innerHeight - line - 1}px 0px` },
    );
    steps.forEach((el) => watch!.observe(el));
  }

  // Phones change height whenever the address bar hides, so only a new width counts.
  let width = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === width && !small.matches) return;
    width = innerWidth;
    listen();
  });
  document.fonts?.ready.then(listen);
  listen();
}
