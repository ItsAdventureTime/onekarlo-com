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

// Opening a system’s details clears a wall of blocks off its text.
export function startBlocks(): void {
  document.querySelectorAll<HTMLDetailsElement>('.sys details').forEach((details) => {
    details.addEventListener('toggle', () => {
      const text = details.querySelector<HTMLElement>('.det');
      if (!details.open || !text || calm.matches) return;
      text.querySelector('.blocks')?.remove();
      const columns = Math.max(8, Math.round(text.clientWidth / 64));
      const rows = Math.max(3, Math.round(text.clientHeight / 34));
      const wall = document.createElement('div');
      wall.className = 'blocks';
      wall.setAttribute('aria-hidden', 'true');
      wall.style.gridTemplate = `repeat(${rows}, 1fr) / repeat(${columns}, 1fr)`;
      for (let i = 0; i < columns * rows; i++) {
        const block = document.createElement('i');
        wall.append(block);
        const delay = (i % columns) * 8 + Math.random() * 60;
        block.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(0.4)' }], { duration: 130, delay, fill: 'both' });
      }
      text.append(wall);
      setTimeout(() => wall.remove(), 8 * columns + 200);
    });
  });
}

// The five small pictures play when they come into view, and again when pointed at or tapped.
export function startPictures(): void {
  if (calm.matches || !('IntersectionObserver' in window)) return;
  // The timings in the stylesheet are the order of events. This slows them down enough to follow.
  const play = (picture: Element, now = true) => {
    picture.classList.add('play');
    picture.getAnimations({ subtree: true }).forEach((a) => {
      a.playbackRate = 0.6;
      if (now) a.play();
      else a.pause();
    });
  };
  const watch = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        // It waits on its first frame until enough of it is in view
        const seen = entry.intersectionRatio >= 0.6;
        if (!entry.isIntersecting) entry.target.classList.remove('play', 'seen');
        else if (seen || !entry.target.classList.contains('seen')) play(entry.target, seen);
        if (seen) entry.target.classList.add('seen');
      }),
    { rootMargin: '100000px 0px 0px 0px', threshold: [0, 0.61] },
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

// The address is only put together after a real click or key press, so programs that
// collect addresses from pages find nothing.
const ADDRESS = [94, 65, 65, 83, 125, 45, 41, 41, 58, 55, 41, 12, 10, 68, 12, 27, 20];
export function startMail(): void {
  const holder = document.querySelector<HTMLElement>('#mail');
  holder?.querySelector('button')?.addEventListener('click', (event) => {
    if (!event.isTrusted) return;
    const address = String.fromCharCode(...ADDRESS.map((code, i) => code ^ (41 + i * 5)));
    const link = document.createElement('a');
    link.className = 'link';
    link.href = `mailto:${address}`;
    link.textContent = address;
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'link';
    copy.textContent = 'Copy';
    copy.addEventListener('click', () =>
      navigator.clipboard.writeText(address).then(
        () => (copy.textContent = 'Copied'),
        () => (copy.textContent = 'Select it to copy'),
      ),
    );
    const status = document.createElement('span');
    status.setAttribute('role', 'status');
    status.append(copy);
    holder.replaceChildren(link, status);
    link.focus();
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
