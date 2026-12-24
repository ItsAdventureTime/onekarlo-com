// Sections appear once as they are reached. Without scripts, or with reduced motion
// requested, everything is simply there.
export function startReveal(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  // Items in a group follow each other.
  const groups = '.drops, .chain, .mini-flow, .mini-chat, .mini-pipe, .mini-doc, .mini-lesson, .route, .method, .relay ol, .slips, .strip';
  document.querySelectorAll(groups).forEach((group) =>
    [...group.children].forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i))),
  );
  document.querySelectorAll('.mini-week b, .trace-map li, .levels td').forEach((el) => {
    const i = el instanceof HTMLTableCellElement ? el.cellIndex : [...el.parentElement!.children].filter((x) => x.tagName === el.tagName).indexOf(el);
    (el as HTMLElement).style.setProperty('--i', String(i));
  });

  document.documentElement.classList.add('motion');
  // The large top margin also reveals anything already passed, for example after a jump.
  const watch = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        watch.unobserve(entry.target);
      }
    },
    { rootMargin: '100000px 0px -12% 0px' },
  );
  document.querySelectorAll('.rv').forEach((el) => watch.observe(el));

  // The brass square rides 56% down the screen. A role is met once its top passes that line.
  const met = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle('met', entry.isIntersecting)),
    { rootMargin: '100000px 0px -44% 0px' },
  );
  document.querySelectorAll('.role').forEach((el) => met.observe(el));
}
