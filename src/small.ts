import { skipPassed } from './reveal';

const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Choose a lot and see where it went.
export function startTrace(): void {
  const trace = document.querySelector<HTMLElement>('#trace');
  const buttons = trace?.querySelectorAll<HTMLButtonElement>('button[data-lot]');
  buttons?.forEach((button) =>
    button.addEventListener('click', () => {
      trace!.dataset.lot = button.dataset.lot;
      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    }),
  );
}

// Press what you can show, and each line of the made-up job answers for itself.
export function startMatch(): void {
  const list = document.querySelector<HTMLElement>('#match');
  const still = document.querySelector<HTMLElement>('#still');
  const said = document.querySelector<HTMLElement>('#said');
  if (!list || !still || !said) return;
  const lines = [...list.children] as HTMLElement[];
  const answers: Record<string, string> = { yes: 'Covered', part: 'Partly: it’s a different tool', no: 'Nothing shown yet' };
  for (const line of lines) {
    const button = line.querySelector('button');
    if (!button) continue;
    button.disabled = false;
    button.addEventListener('click', () => {
      const on = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(on));
      line.dataset.used = '';
      line.dataset.is = on ? line.dataset.on! : 'no';
      line.querySelector('.ask span')!.textContent = answers[line.dataset.is];
      const open = lines.filter((other) => other.dataset.is !== 'yes').map((other) => other.dataset.name!);
      const last = open.pop();
      // Not every press changes the list below, so a screen reader hears the answer itself.
      said.textContent = `${line.querySelector('.ask b')!.textContent}. ${answers[line.dataset.is]}.`;
      still.textContent = `${open.length ? `${open.join(', ')} and ` : ''}${last}.`;
    });
  }
}

// The payment rule the visitor tests in the last decision.
export function startRule(): void {
  const approved = document.querySelector<HTMLButtonElement>('#r-approved');
  const received = document.querySelector<HTMLButtonElement>('#r-received');
  const result = document.querySelector<HTMLElement>('#result');
  if (!approved || !received || !result) return;
  const on = (button: HTMLButtonElement) => button.getAttribute('aria-pressed') === 'true';
  for (const button of [approved, received]) {
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', String(!on(button)));
      const ok = on(approved) && on(received);
      result.dataset.ok = String(ok);
      result.textContent = ok
        ? 'Payment allowed: approved, and the goods are here.'
        : on(approved)
          ? 'Payment blocked: the goods haven’t arrived.'
          : 'Payment blocked: nobody has approved the order.';
    });
  }
}

// The visitor makes the four decisions of one made-up build. A poor choice explains
// itself and stays put; a sound one moves the work to the next stage.
export function startSeat(): void {
  const seat = document.querySelector<HTMLElement>('#seat');
  const why = document.querySelector<HTMLElement>('#why-not');
  if (!seat || !why) return;
  const turns = [...seat.querySelectorAll<HTMLElement>('.turn')];

  function show(turn: number): void {
    seat!.dataset.turn = String(turn);
    turns.forEach((el, i) => (el.hidden = i !== turn - 1));
    why!.textContent = '';
    if (turn === 1) {
      const received = seat!.querySelector<HTMLElement>('#r-received')!;
      if (received.getAttribute('aria-pressed') === 'true') received.click();
      ship.dataset.why = untested;
    }
    const title = turns[turn - 1].querySelector('h4')!;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    title.scrollIntoView({ block: 'nearest' });
  }

  // The last decision only counts once the visitor has seen a payment go through.
  const ship = seat.querySelector<HTMLElement>('#ship')!;
  const untested = ship.dataset.why;
  seat.querySelector('.rule')!.addEventListener('click', () => {
    if (seat.querySelector<HTMLElement>('#result')!.dataset.ok !== 'true') return;
    delete ship.dataset.why;
    why.textContent = '';
  });

  turns.forEach((el, i) =>
    el.querySelectorAll<HTMLButtonElement>('.choice').forEach((button) =>
      button.addEventListener('click', () => {
        if (!button.dataset.why) return show(i + 1 < turns.length ? i + 2 : 1);
        why.textContent = button.dataset.why;
        why.scrollIntoView({ block: 'nearest' });
      }),
    ),
  );
}

// The words under “What’s inside” and “How it works” come up one after another when someone
// opens them. Each is wrapped only while it moves, so a screen reader finds whole sentences.
export function startDetails(): void {
  if (calm.matches) return;
  document.querySelectorAll('details').forEach((details) => {
    const summary = details.querySelector('summary')!;
    summary.nextElementSibling!.classList.add('told');
    const lines = [...details.querySelectorAll<HTMLElement>('li, .stack')];
    lines.forEach((line, row) => line.style.setProperty('--i', String(row * 5)));
    let landed = 0;
    // A click also covers the keyboard, and comes just before the panel opens
    summary.addEventListener('click', () => {
      if (details.open) return;
      lines.forEach((line, row) =>
        line.replaceChildren(
          ...line.textContent!.trim().split(/\s+/).flatMap((word, i) => {
            const span = document.createElement('span');
            span.className = 'w';
            span.textContent = word;
            span.style.setProperty('--i', String(row * 5 + i));
            return i ? [' ', span] : [span];
          }),
        ),
      );
      clearTimeout(landed);
      landed = window.setTimeout(() => lines.forEach((line) => (line.textContent = line.textContent)), 2400);
    });
  });
}

// The five small pictures play when they come into view, and again when pointed at or tapped.
export function startPictures(): void {
  if (calm.matches || !('IntersectionObserver' in window)) return;
  // The timings in the stylesheet are the order of events. A large screen shows a picture for
  // longer, so there it plays slower. On a phone it starts early and keeps up with the thumb.
  const phone = matchMedia('(max-width: 859px), (max-height: 599px)').matches;
  const enough = phone ? 0.1 : 0.3;
  const slow = 1 / 0.65;
  const play = (picture: Element, now = true) => {
    const fresh = !picture.classList.contains('play');
    picture.classList.add('play');
    picture.getAnimations({ subtree: true }).forEach((move) => {
      if (!(move instanceof CSSAnimation)) return;
      // Longer times, not a lower playback rate: older Safari runs any other rate on the main thread
      if (fresh && !phone) {
        const { delay, duration } = move.effect!.getTiming();
        move.effect!.updateTiming({ delay: (delay ?? 0) * slow, duration: Number(duration) * slow });
      }
      if (now) move.play();
      else move.pause();
    });
  };
  const watch = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // It waits on its first frame until enough of it is in view
        const seen = entry.intersectionRatio >= enough;
        if (!entry.isIntersecting) entry.target.classList.remove('play', 'seen');
        else if (seen || !entry.target.classList.contains('seen')) play(entry.target, seen);
        if (seen) entry.target.classList.add('seen');
      });
      skipPassed(entries);
    },
    { rootMargin: '100000px 0px 0px 0px', threshold: [0, enough + 0.01] },
  );
  document.querySelectorAll<HTMLElement>('.pic').forEach((picture) => {
    watch.observe(picture);
    const again = () => {
      if (picture.getAnimations({ subtree: true }).some((a) => a.playState === 'running')) return;
      picture.classList.remove('play');
      void picture.offsetWidth; // Restarts the animations
      play(picture);
    };
    picture.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && again());
    picture.addEventListener('click', again);
  });
}

// The strip along the top. Browsers with scroll timelines draw it without a script.
export function startStrip(): void {
  const strip = document.querySelector<HTMLElement>('.progress');
  if (!strip || CSS.supports('animation-timeline: scroll()')) return;
  const page = document.documentElement;
  // The length of the page is measured only when it changes, never while scrolling
  let length = 1;
  const draw = () => strip.style.setProperty('--read', Math.min(1, Math.max(0, scrollY / length)).toFixed(4));
  const measure = () => {
    length = Math.max(1, page.scrollHeight - innerHeight);
    draw();
  };
  addEventListener('scroll', draw, { passive: true });
  addEventListener('resize', measure);
  new ResizeObserver(measure).observe(document.body);
}

// The arrow in the corner. It shows up once someone scrolls and leads to the end of the page.
// There it turns over, and it keeps leading back to the top until someone is there. Scrolling up
// a little to read something again doesn't turn it back.
export function startEnds(): void {
  const arrow = document.querySelector<HTMLAnchorElement>('#ends');
  const end = document.querySelector('#end');
  if (!arrow || !end) return;
  const point = (to: '#top' | '#end') => {
    if (arrow.getAttribute('href') === to) return;
    const label = to === '#top' ? 'Scroll to the top' : 'Scroll to the bottom';
    arrow.setAttribute('href', to);
    arrow.setAttribute('aria-label', label);
    arrow.title = label;
  };
  const scrolled = () => {
    const away = scrollY > 40;
    arrow.classList.toggle('on', away);
    if (!away) point('#end');
  };
  addEventListener('scroll', scrolled, { passive: true });
  scrolled();
  new IntersectionObserver((entries) => entries.at(-1)!.intersectionRatio > 0.5 && point('#top'), { threshold: 0.51 }).observe(end);
  // Text that changes on the way down can make the page a line longer, so it finishes the job.
  // Someone who stops the scrolling earlier is left alone.
  const finish = () => {
    const left = document.documentElement.scrollHeight - innerHeight - scrollY;
    if (left > 1 && left < 120) scrollBy(0, left);
  };
  // The same function each time, so presses can't pile up listeners in a browser without scrollend
  arrow.addEventListener('click', () => {
    if (arrow.hash === '#end') addEventListener('scrollend', finish, { once: true });
  });
}

// Mark the section being read in the menu bar.
export function startNav(): void {
  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>('.menubar nav a').forEach((link) => links.set(link.hash.slice(1), link));
  const watch = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = links.get(entry.target.id);
        if (entry.isIntersecting) link?.setAttribute('aria-current', 'true');
        else link?.removeAttribute('aria-current');
      }
    },
    { rootMargin: '-45% 0px -54% 0px' },
  );
  links.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) watch.observe(section);
  });
}
