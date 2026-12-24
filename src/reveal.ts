// Pictures play once, when half of them is in view. The text around them never moves.
// Without scripts, or with reduced motion requested, they show their last frame.
export function startReveal(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  // Items in a group follow each other.
  const groups = '.drops, .chain, .mini-flow, .mini-chat, .mini-pipe, .mini-doc, .mini-lesson, .mini .checks, .route, .method, .relay ol, .slips, .strip';
  document.querySelectorAll(groups).forEach((group) =>
    [...group.children].forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i))),
  );
  document.querySelectorAll('.mini-week b, .trace-map li, .levels td').forEach((el) => {
    const i = el instanceof HTMLTableCellElement ? el.cellIndex : [...el.parentElement!.children].filter((x) => x.tagName === el.tagName).indexOf(el);
    (el as HTMLElement).style.setProperty('--i', String(i));
  });

  document.documentElement.classList.add('motion');
  // The large top margin also finishes anything already passed, for example after a jump.
  const watch = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        watch.unobserve(entry.target);
      }
    },
    { rootMargin: '100000px 0px 0px 0px', threshold: 0.5 },
  );
  document.querySelectorAll('.scene').forEach((el) => watch.observe(el));

  // The van starts in the free place under Inspecting, wherever that is at this width.
  const van = document.querySelector<HTMLElement>('#van');
  const last = van?.closest('section')?.previousElementSibling?.querySelector('.job:last-child');
  if (van && last) {
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        const to = van.getBoundingClientRect();
        const from = last.getBoundingClientRect();
        van.style.setProperty('--dx', `${from.left - to.left}px`);
        van.style.setProperty('--dy', `${from.bottom + 10 - to.top}px`);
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
