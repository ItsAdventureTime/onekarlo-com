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

// What a quick flick or a jump has already carried off the top goes straight to its end.
// Playing it up there would cost work that nobody sees. The styles are settled once for all.
export function skipPassed(entries: IntersectionObserverEntry[]): void {
  entries
    .filter((entry) => entry.boundingClientRect.bottom < 0)
    .flatMap((entry) => entry.target.getAnimations({ subtree: true }))
    .forEach((move) => move.finish());
}

// Tells when the square on the line reaches something, and when it lets go again. With a share of
// 0 that is when its lower edge touches the top of the thing. With 0.5 it is when their middles
// meet, which is where a line joins a note.
// The square rests at 56svh, a height that stays the same while a phone's address bar comes and
// goes. So this measures down from the top of the screen. A share of the screen's height would
// drift away from the square.
export function onLine(things: Iterable<Element>, share: 0 | 0.5, tell: (touched: Map<Element, boolean>, entries: IntersectionObserverEntry[]) => void): void {
  const all = [...things];
  const squares = [...document.querySelectorAll<HTMLElement>('.steps .rail b, .thread b')];
  let watch: IntersectionObserver | undefined;
  let edge = 0;
  const start = () => {
    const square = squares.find((el) => el.offsetHeight);
    if (!square) return;
    const next = Math.round(parseFloat(getComputedStyle(square).top) + square.offsetHeight * (1 - share));
    if (next === edge) return;
    edge = next;
    watch?.disconnect();
    watch = new IntersectionObserver(
      (entries) =>
        tell(
          new Map(
            entries.map(({ target, intersectionRatio, boundingClientRect: box }) => [target, box.height > 0 && box.top < edge && intersectionRatio < 1 - share]),
          ),
          entries,
        ),
      // Whatever is still wholly below the edge hasn't been reached
      { rootMargin: `-${edge}px 100000px 100000px 100000px`, threshold: share ? [0, share] : [0, 1] },
    );
    all.forEach((el) => watch!.observe(el));
  };
  requestAnimationFrame(start);
  addEventListener('resize', start);
}

export function startReveal(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  // Headings light up word by word where they stand. The first one is already split in the page.
  const headings = document.querySelectorAll<HTMLElement>('.band:not(#top) h2, .review h3, .proj h3, .more-head h3, .seat h3');
  headings.forEach((heading) => {
    const words = heading.textContent!.trim().split(/\s+/);
    heading.replaceChildren(
      ...words.flatMap((word, i) => {
        const span = document.createElement('span');
        span.className = 'w';
        span.textContent = word;
        span.style.setProperty('--i', String(i));
        return [span, ' '];
      }),
    );
    heading.classList.add('words');
  });

  const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
  all('.head p, .proj-text > :not(h3), .sys > :not(.pic), .method li > *, .review p, .seat-text p, .role > :first-child, .lab-text p, .ops-text p, .close .intro').forEach((el) => el.classList.add('calm'));
  all('.shot, .pic, .mini, .demo, .route').forEach((el) => el.classList.add('panel'));
  // Every part of a picture is a scene of its own, so nothing plays before it can be seen.
  all('.chain, .bars, .trace-map, .board section, .said, .report, .mini, .mini-flow, .route, .method li, .where, .match li').forEach((el) => el.classList.add('scene'));

  // Items in a group follow each other.
  const number = (el: Element, i: number, name = '--i') => (el as HTMLElement).style.setProperty(name, String(i));
  all('.drops, .chain, .asks ul, .mini-flow, .mini-chat, .mini-pipe, .mini-doc, .mini-lesson, .checks, .route, .method, .relay ol, .slips, .strip, .where, .match, .report').forEach((group) =>
    [...group.children].filter((el) => !el.matches('.drops, .slips-title')).forEach((el, i) => number(el, i)),
  );
  all('.board section').forEach((section, i) => {
    number(section, i, '--s');
    section.querySelectorAll('.job').forEach((job, j) => number(job, j));
  });
  all('.mini-week b, .trace-map li').forEach((el) => {
    number(el, [...el.parentElement!.children].filter((x) => x.tagName === el.tagName).indexOf(el));
  });

  document.documentElement.classList.add('motion');
  // Words light up once, as they come onto the screen. Those already above it stay as they are.
  const read = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, boundingClientRect, target }) => {
        if (!isIntersecting) return;
        if (boundingClientRect.bottom >= 0) target.classList.add('in');
        read.unobserve(target);
      }),
    { rootMargin: '100000px 0px 0px 0px' },
  );
  all('.words, .calm').forEach((el) => read.observe(el));

  // Pictures below the screen are loose, and what has been passed stays joined up. A part
  // starts when its top edge is on the screen, however tall it is, and only comes loose again
  // once it has left. Waiting parts sit a little low, so on phones the edge itself is early
  // enough. The large top margin counts everything above as seen, for example after a jump.
  // A note waits a little low and large, and lands once enough of it shows to be seen.
  // Each one is watched by a single observer at a time: first for coming in, then for leaving.
  const parts = all('.scene, .panel');
  const slips = all('.slip');
  const arrive = (entries: IntersectionObserverEntry[], watch: IntersectionObserver) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('in');
      watch.unobserve(target);
      leave.observe(target);
    });
    skipPassed(entries);
  };
  const land = new IntersectionObserver(arrive, { rootMargin: '100000px 0px -54px 0px' });
  const phone = matchMedia('(max-width: 859px), (max-height: 599px)').matches;
  const enter = new IntersectionObserver(arrive, { rootMargin: `100000px 0px ${phone ? '0px' : '-6%'} 0px` });
  const leave = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (isIntersecting) return;
        target.classList.remove('in');
        // A line someone pressed plays in its normal order the next time.
        delete (target as HTMLElement).dataset.used;
        leave.unobserve(target);
        (target.matches('.slip') ? land : enter).observe(target);
      }),
    { rootMargin: '100000px 0px 80px 0px' },
  );
  parts.forEach((el) => enter.observe(el));
  slips.forEach((el) => land.observe(el));

  // Paper shows every picture joined up. Afterwards, what is below the screen comes loose again.
  addEventListener('beforeprint', () => [...parts, ...slips].forEach((el) => el.classList.add('in')));
  addEventListener('afterprint', () =>
    [...parts, ...slips].forEach((el) => {
      leave.unobserve(el);
      leave.observe(el);
    }),
  );

  // The square on the opening line pulls to show it can move. Once someone scrolls, it is theirs.
  const settle = () => {
    const squares = [...document.querySelectorAll<HTMLElement>('.steps .rail b, .thread b')];
    const places = squares.map((square) => getComputedStyle(square).translate);
    squares.forEach((square, i) => {
      const from = places[i];
      // The one tied to the scroll bar stays
      square.getAnimations().forEach((move) => (move as CSSAnimation).animationName !== 'finish' && move.cancel());
      if (from !== 'none') square.animate([{ translate: from }, { translate: '0 0' }], { duration: 250, easing: 'ease-out' });
    });
  };
  addEventListener('scroll', settle, { once: true, passive: true });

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

  // A role is met once the square touches its marker. On phones, a note and a step's entry are
  // met at half their height, where they join the line.
  const meet = (touched: Map<Element, boolean>, entries: IntersectionObserverEntry[]) => {
    touched.forEach((met, el) => el.classList.toggle('met', met));
    skipPassed(entries);
  };
  onLine(all('.role'), 0, meet);
  onLine(all('.entry, .slip'), 0.5, meet);
}
