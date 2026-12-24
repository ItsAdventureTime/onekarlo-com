// Loose pieces get joined up as they come into view. Without scripts, or with reduced motion
// requested, everything is already in place.

// Where an element sits in the page, no matter how far it has been moved or tilted
export function spot(el: HTMLElement): { x: number; y: number } {
  let x = 0;
  let y = 0;
  for (let at: Element | null = el; at instanceof HTMLElement; at = at.offsetParent) {
    x += at.offsetLeft;
    y += at.offsetTop;
  }
  return { x, y };
}

export function startReveal(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  // The large headings are taken apart into words. The first one is already split in the page.
  const headings = document.querySelectorAll<HTMLElement>('.band:not(#top) h2, .review h3');
  headings.forEach((heading) => {
    const words = heading.textContent!.trim().split(/\s+/);
    heading.replaceChildren(
      ...words.flatMap((word) => {
        const span = document.createElement('span');
        span.className = 'w';
        span.textContent = word;
        return [span, ' '];
      }),
    );
    heading.classList.add('words');
  });

  // Items in a group follow each other.
  const groups = '.words, .drops, .chain, .asks ul, .mini-flow, .mini-chat, .mini-pipe, .mini-doc, .mini-lesson, .mini .checks, .route, .method, .relay ol, .slips, .strip';
  document.querySelectorAll(groups).forEach((group) =>
    [...group.children].filter((el) => !el.matches('.drops, .slips-title')).forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i))),
  );
  document.querySelectorAll('.board .job').forEach((el, i) => (el as HTMLElement).style.setProperty('--i', String(i)));
  document.querySelectorAll('.mini-week b, .trace-map li, .levels td').forEach((el) => {
    const i = el instanceof HTMLTableCellElement ? el.cellIndex : [...el.parentElement!.children].filter((x) => x.tagName === el.tagName).indexOf(el);
    (el as HTMLElement).style.setProperty('--i', String(i));
  });

  document.documentElement.classList.add('motion');
  // What is below the screen is loose, and what has been passed stays joined up. The large top
  // margin counts everything above as seen, for example after a jump.
  const watch = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) entry.target.classList.remove('in');
        else if (entry.intersectionRatio >= 0.4) entry.target.classList.add('in');
      }
    },
    { rootMargin: '100000px 0px -6% 0px', threshold: [0, 0.41] },
  );
  document.querySelectorAll('.scene, .words').forEach((el) => watch.observe(el));

  // The van starts in the free place under Inspecting, wherever that is at this width.
  const van = document.querySelector<HTMLElement>('#van');
  const last = van?.closest('section')?.previousElementSibling?.querySelector<HTMLElement>('.job:last-child');
  if (van && last) {
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        const to = spot(van);
        const from = spot(last);
        van.style.setProperty('--dx', `${from.x - to.x}px`);
        van.style.setProperty('--dy', `${from.y + last.offsetHeight + 10 - to.y}px`);
      },
      { rootMargin: '400px' },
    );
    near.observe(van.closest('.shot')!);
  }

  // The brass square rides 56% down the screen. A role is met once its top passes that line.
  const met = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle('met', entry.isIntersecting)),
    { rootMargin: '100000px 0px -44% 0px' },
  );
  document.querySelectorAll('.role').forEach((el) => met.observe(el));
}
